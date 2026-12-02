export interface UserType {
  id: number;
  name: string;
  email: string;
  password: string;
}

export type SessionUserType = Pick<UserType, "id" | "name" | "email">;