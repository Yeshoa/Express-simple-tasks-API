// GET
export interface User {
  id: number;
  email: string;
  password_hash: string;
  created_at: Date;
}
// POST
export interface RegisterInput {
  email: string;
  password: string;
}
// POST
export interface LoginInput {
  email: string;
  password: string;
}
// POST
export interface AuthResponse {
  token: string;
  user: {
    id: number;
    email: string;
  };
}
// Payload
export interface JWTPayload {
  userId: number;
  email: string;
}