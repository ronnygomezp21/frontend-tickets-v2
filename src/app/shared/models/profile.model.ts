export interface Profile {
  id: string;
  name: string;
  description: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreateProfileDto {
  name: string;
  description: string;
}

export interface UpdateProfileDto {
  name?: string;
  description?: string;
}
