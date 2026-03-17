export interface Cliente {
    _id: string; // ID único para el documento
    cliente_id: string; // ID del cliente
    nombre: string; // Nombre del cliente
    telefono: string; // Teléfono del cliente
    matricula: string; // Matrícula del cliente
    email: string; // Correo electrónico del cliente
    username?: string;  // Opcional
    password?: string;  // Opcional
  }
  