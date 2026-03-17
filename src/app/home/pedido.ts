export interface Pedido {
  _id: string;
  cliente_id: string;
  nombreMatricula: string; // Agrega esta línea para el nombre o matrícula del cliente
  productos: any[];
  mesa: string;
  mesero: string;
  fecha: Date;
  status: string;
}
