import { Profile } from './profile.model';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  profile_id?: string;
  profile?: Profile;
  created_at?: string;
  updated_at?: string;
}

export interface CreateUserDto {
  name: string;
  email: string;
  password: string;
  profile_id: string;
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
  password?: string;
  profile_id?: string;
}
