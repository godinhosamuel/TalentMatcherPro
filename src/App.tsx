// App.tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy, useState, useEffect } from 'react'; // <-- ADD useState and useEffect here
import { ThemeProvider } from './components/ThemeProvider';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import LoadingSpinner from './components/common/LoadingSpinner';

// Get the current user from Cognito config
import { getCurrentUser as getCognitoCurrentUser } from './config/cognitoConfig';
import { CognitoUser } from 'amazon-cognito-identity-js';

// Lazy-loaded components
const Dashboard = lazy(() => import('./pages/Dashboard'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const CandidateDetails = lazy(() => import('./pages/CandidateDetails'));
const UploadCV = lazy(() => import('./pages/UploadCV'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Signup'));
const ConfirmSignUp = lazy(() => import('./pages/ConfirmSignUp'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword')); 

function App() {
  // State to hold user email and loading state
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true); // To indicate if auth data is still being fetched

  // 
  useEffect(() => {
    const fetchUserEmail = () => {
      const cognitoUser: CognitoUser | null = getCognitoCurrentUser();

      if (cognitoUser) {
        // Check session validity first
        cognitoUser.getSession((err: any, session: any) => {
          if (err || !session.isValid()) {
            console.error('Invalid or expired session:', err);
            setUserEmail(null);
            setLoadingAuth(false);
            return;
          }

          // Session valid, now get attributes
          cognitoUser.getUserAttributes((attrErr, attributes) => {
            if (attrErr) {
              console.error('Error fetching user attributes:', attrErr);
              setUserEmail(null);
            } else if (attributes) {
              const emailAttr = attributes.find(attr => attr.getName() === 'email');
              if (emailAttr) {
                setUserEmail(emailAttr.getValue());
              } else {
                console.warn("Email attribute not found for the current user.");
                setUserEmail(cognitoUser.getUsername() || 'unknown@example.com');
              }
            } else {
                console.warn("No attributes found for the current user.");
                setUserEmail(cognitoUser.getUsername() || 'unknown@example.com');
            }
            setLoadingAuth(false);
          });
        });
      } else {
        // No user signed in
        console.log('No Cognito user signed in.');
        setUserEmail(null);
        setLoadingAuth(false);
      }
    };

    fetchUserEmail();
  }, []); // Empty dependency array means this runs once on mount

  // This will show a spinner for the entire app until authentication status is known.
  if (loadingAuth) {
    return <LoadingSpinner />;
  }

  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />

            <Route path="login" element={
              <Suspense fallback={<LoadingSpinner />}>
                <Login />
              </Suspense>
            } />

            <Route path="register" element={
              <Suspense fallback={<LoadingSpinner />}>
                <Register />
              </Suspense>
            } />

            <Route path="search" element={
              <Suspense fallback={<LoadingSpinner />}>
                <SearchPage />
              </Suspense>
            } />

            <Route path="profile" element={
              <Suspense fallback={<LoadingSpinner />}>
                {userEmail ? (
                  <ProfilePage userEmail={userEmail} />
                ) : (
                  <Login />
                )}
              </Suspense>
            } />

            <Route path="candidate/:id" element={
              <Suspense fallback={<LoadingSpinner />}>
                <CandidateDetails />
              </Suspense>
            } />

            <Route path="dashboard" element={
              <Suspense fallback={<LoadingSpinner />}>
                {userEmail ? ( 
                  <Dashboard userEmail={userEmail} />
                ) : (
                  <Login />
                )}
              </Suspense>
              } 
            />
            <Route path="upload-cv" element={
                <Suspense fallback={<LoadingSpinner />}>
                  {userEmail ? ( 
                    <UploadCV userEmail={userEmail} />
                  ) : (
                    <Login />
                  )}
                </Suspense>
              } 
            />

            <Route path="confirm" element={
              <Suspense fallback={<LoadingSpinner />}>
                <ConfirmSignUp />
              </Suspense>
            } />

            <Route
              path="forgot-password"
              element={
                <Suspense fallback={<LoadingSpinner />}>
                  <ForgotPassword />
                </Suspense>
              }
            />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;


