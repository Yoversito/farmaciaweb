export interface Rol {
  idRol?: number;
  nombre: string;
}

export interface Usuario {
  idUsuario?: number;
  nombre: string;
  email: string;
  estado: boolean;
  rol: Rol;
}
