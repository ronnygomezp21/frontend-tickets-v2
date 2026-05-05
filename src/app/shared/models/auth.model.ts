import { ProfileOption } from './profile-option.model';
import { Profile } from './profile.model';
import { User } from './user.model';

export interface ProfileWithOptions extends Profile {
  options: ProfileOption[];
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  profile: ProfileWithOptions;
  token: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  id: string;
  name: string;
  email: string;
  profile: Profile;
}

export interface AuthResponse extends User{
  token: string;
}
