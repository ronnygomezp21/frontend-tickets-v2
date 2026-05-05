import { Option } from './option.model';
import { Profile } from './profile.model';

export interface ProfileOption {
  id: string;
  profile_id: string;
  option_id: string;
  option?: Option;
  profile?: Profile;
}

export interface CreateProfileOptionDto {
  profileOptions: { profile_id: string; option_id: string }[];
}

export interface DeleteProfileOptionDto {
  options: string[];
}
