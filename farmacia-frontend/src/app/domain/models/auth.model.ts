export interface LoginRequest {
  username: string;
  password: string;
}

export interface TokenResponse {
  tokenType: string;
  token: string;
  roles: string[];
}
