import { gql } from '@apollo/client';

export const LOGIN = gql`
  query Login($loginData: UserLoginDto!) {
    login(loginData: $loginData) {
      token
    }
  }
`;

export const REFRESH_TOKEN = gql`
  query RefreshToken {
    refreshToken {
      token
    }
  }
`;

export const ADD_NEW_USER = gql`
  mutation AddNewUser($userData: CreateUserDto!) {
    addNewUser(userData: $userData) {
      id
      email
      name
      surname
    }
  }
`;
