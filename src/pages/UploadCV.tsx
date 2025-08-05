import { useState, ChangeEvent } from 'react';
import { Upload, Check, X} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
interface UploadCVProps {
  userEmail: string;
}

const UploadCV = ({ userEmail }: UploadCVProps) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false); // NEW STATE

  const GET_PRESIGNED_URL_API_URL = 'https://6h363ovoyg.execute-api.us-east-1.amazonaws.com/generate-upload-url';
  const DELETE_CV_API_URL = 'https://94twx5tnf5.execute-api.us-east-1.amazonaws.com/delete-resume';

  const navigate = useNavigate();

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const processFile = (file: File) => {
    const allowedTypes = ['application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      setUploadError('Please upload a PDF document only.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('File size should be less than 5MB.');
      return;
    }

    setFileName(file.name);
    setSelectedFile(file);
    setUploadError(null);
    setUploadComplete(false);
    setUploading(false);
  };

  const initiateUploadProcess = async () => {
    if (!selectedFile) {
      setUploadError("No file selected for upload.");
      return;
    }

    setUploading(true);
    setUploadError(null);

    try {
      const deleteResponse = await fetch(DELETE_CV_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userEmail }),
      });

      if (deleteResponse.ok) {
        const result = await deleteResponse.json();
        console.log("Delete result:", result);
      } else {
        console.warn("Delete resume failed or unnecessary.");
      }

      const presignedUrlResponse = await fetch(GET_PRESIGNED_URL_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: selectedFile.name,
          fileType: selectedFile.type,
          userEmail,
        }),
      });

      if (!presignedUrlResponse.ok) {
        throw new Error(`Failed to get upload URL`);
      }

      const { uploadURL } = await presignedUrlResponse.json();
      if (!uploadURL) throw new Error('No upload URL received.');

      const s3UploadResponse = await fetch(uploadURL, {
        method: 'PUT',
        body: selectedFile,
        headers: { 'Content-Type': selectedFile.type },
      });

      if (!s3UploadResponse.ok) {
        throw new Error(`Upload to S3 failed`);
      }

      setUploading(false);
      setUploadComplete(true);
      setProcessing(true);

      setTimeout(() => {
        setProcessing(false);
      }, 80000); // 1 minutes 20 seconds

    } catch (error: any) {
      console.error(error);
      setUploadError(error.message || 'Upload failed');
      setUploading(false);
      setUploadComplete(false);
    }
  };

  const resetForm = () => {
    setFileName(null);
    setSelectedFile(null);
    setUploadComplete(false);
    setUploadError(null);
    setUploading(false);
    setProcessing(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 font-heading">Upload Your CV</h1>
        <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
          Upload your CV and let our intelligent system analyze your skills and experience to find the perfect job matches.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {/* Stepper */}
        <div className="border-b border-gray-200">
          <div className="max-w-3xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <Step number={1} active={!uploadComplete} label="Upload CV" />
              <div className="flex-grow mx-6 h-0.5 bg-gray-200"></div>
              <Step number={2} active={uploadComplete || processing} label="Skill Analysis" />
              <div className="flex-grow mx-6 h-0.5 bg-gray-200"></div>
              <Step number={3} active={!processing && uploadComplete} label="Match Results" />
            </div>
          </div>
        </div>

        {/* Upload, Processing, or Complete View */}
        <div className="p-6 md:p-10">
          {!uploadComplete ? (
            // Upload UI
            <div
              className={`border-2 border-dashed rounded-lg p-6 ${
                dragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 bg-gray-50'
              } transition-colors duration-200 text-center`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div className="mx-auto flex flex-col items-center justify-center">
                <Upload className={`h-12 w-12 ${uploading ? 'text-blue-600 animate-pulse' : 'text-gray-400'}`} />
                <h3 className="mt-4 text-lg font-medium text-gray-900">
                  {fileName ? fileName : 'Drag and drop your CV here'}
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  {fileName ? 'File selected. Click Upload CV to start.' : 'Support for PDF up to 5MB'}
                </p>

                {uploadError && (
                  <div className="mt-4 text-sm text-red-600 bg-red-50 px-4 py-2 rounded-md flex items-center">
                    <X className="h-4 w-4 mr-2" />
                    {uploadError}
                  </div>
                )}

                <div className="mt-6">
                  {fileName ? (
                    <div className="flex space-x-4">
                      <button onClick={resetForm} className="btn btn-outline text-sm" disabled={uploading}>
                        Choose Different File
                      </button>
                      <button
                        onClick={initiateUploadProcess}
                        className="btn btn-primary text-sm flex items-center"
                        disabled={!selectedFile || uploading}
                      >
                        {uploading ? (
                          <>
                            <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                            Uploading...
                          </>
                        ) : (
                          <>Upload CV</>
                        )}
                      </button>
                    </div>
                  ) : (
                    <>
                      <label htmlFor="file-upload" className="btn btn-primary text-sm cursor-pointer">
                        Select File
                      </label>
                      <input
                        id="file-upload"
                        type="file"
                        className="hidden"
                        onChange={handleFileChange}
                        accept=".pdf"
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          ) : processing ? (
            // Processing animation
            <div className="text-center py-10 animate-pulse">
              <div className="mx-auto flex flex-col items-center justify-center">
                <div className="h-16 w-16 rounded-full bg-yellow-100 flex items-center justify-center animate-spin">
                  <Upload className="h-8 w-8 text-yellow-600" />
                </div>
                <h3 className="mt-4 text-xl font-medium text-yellow-800">
                  Analyzing your resume...
                </h3>
                <p className="mt-2 text-yellow-700 max-w-md">
                  Our AI is extracting your skills and experience. This will take around a minute.
                </p>
              </div>
            </div>
          ) : (
            // Upload complete
            <div className="text-center py-10">
              <div className="mx-auto flex flex-col items-center justify-center">
                <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
                  <Check className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="mt-4 text-xl font-medium text-gray-900">Upload Complete!</h3>
                <p className="mt-2 text-gray-600 max-w-md">
                  Your CV has been uploaded and processed successfully.
                </p>
                <div className="mt-8">
                  {/* <button onClick={resetForm} className="btn btn-secondary text-sm"> */}
                  <button onClick={() => navigate('/dashboard')} className="btn btn-primary text-sm">
                    Dashboard
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Reusable Step Circle Component
const Step = ({ number, active, label }: { number: number; active: boolean; label: string }) => {
  return (
    <div className="flex items-center">
      <div className={`flex-shrink-0 h-8 w-8 rounded-full ${active ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-400'} flex items-center justify-center`}>
        <span className="text-sm font-medium">{number}</span>
      </div>
      <div className="ml-3">
        <p className={`text-sm font-medium ${active ? 'text-gray-900' : 'text-gray-400'}`}>{label}</p>
      </div>
    </div>
  );
};

export default UploadCV;
