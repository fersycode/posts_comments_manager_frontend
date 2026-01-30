export interface RegisterDto {
  email: string;
  password: string;
  name: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: {
    _id: string;
    email: string;
    name: string;
  };
  token: string;
}

export interface AuthResponse {
  user: {
    _id: string;
    email: string;
    name: string;
  };
  access_token: string;
}
