// AWS Configuration
export const awsConfig = {
  Auth: {
    region: 'us-east-1',
    userPoolId: 'us-east-1_example',
    userPoolWebClientId: 'example-client-id',
    authenticationFlowType: 'USER_SRP_AUTH',
    oauth: {
      domain: 'your-domain.auth.us-east-1.amazoncognito.com',
      scope: ['email', 'profile', 'openid'],
      redirectSignIn: 'http://localhost:5173/',
      redirectSignOut: 'http://localhost:5173/',
      responseType: 'code'
    }
  },
  Storage: {
    region: 'us-east-1',
    bucket: 'talent-matcher-pro-uploads',
  }
};

// Note: In a real application, you would:
// 1. Use environment variables for sensitive information
// 2. Set up proper CORS settings for S3 buckets
// 3. Configure proper IAM roles and policies