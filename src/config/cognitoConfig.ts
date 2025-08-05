import { CognitoUserPool, CognitoUser } from 'amazon-cognito-identity-js';

const poolData = {
  UserPoolId: 'us-east-1_BfCEjKwAk',
  ClientId: '6i56850g7n6gtvveqku793k0tr',
};

const userPool = new CognitoUserPool(poolData);

export const getCurrentUser = (): CognitoUser | null => {
  return userPool.getCurrentUser();
};

export default userPool;
