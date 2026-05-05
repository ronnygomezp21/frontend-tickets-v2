export interface Module {
  id: string;
  name: string;
  description: string;
  active: boolean;
}

export interface CreateModuleDto {
  name: string;
  description: string;
}

export interface UpdateModuleDto {
  name?: string;
  description?: string;
  active?: boolean;
}
