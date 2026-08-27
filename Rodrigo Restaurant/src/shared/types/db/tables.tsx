export type ID = number;

export type Usuario = {
  id: ID;
  nombres: string;
  id_rol: ID | null;
  correo: string;
  fecharegistro: string;
  estado: string;
  id_auth: string;
  id_empresa: ID | null;
  tema: string;
  telefono: string | null;
};

export type Rol = {
  id: ID;
  nombre: string;
};

export type Empresa = {
  id: ID;
  nombre: string;
  id_usuario: ID;
};

export type Sucursal = {
  id: ID;
  nombre: string;
  direccion_fiscal: string | null;
  id_empresa: ID;
  delete: boolean;
};

export type Sala = {
  id: ID;
  nombre: string;
  id_sucursal: ID;
};

export type Mesa = {
  id: ID;
  nombre: string;
  id_salon: ID;
  posicion: Record<string, unknown> | null;
  estado: string;
};

export type AsignacionSucursal = {
  id: ID;
  id_sucursal: ID;
  id_usuario: ID;
};