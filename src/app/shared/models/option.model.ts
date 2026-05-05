import { Module } from "./module.model";

export interface Option {
  id: string;
  module_id: string;
  name: string;
  path: string;
  icon: string;
  module : Module;
}

export interface CreateOptionDto {
  name: string;
  path: string;
  icon: string;
  module_id: string;
}

export interface UpdateOptionDto {
  name?: string;
  description?: string;
  path?: string;
  icon?: string;
  module_id?: string;
}
