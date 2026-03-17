export interface Producto {
  _id: string;
  _rev: string;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  seleccionado?: boolean; // Agregado para permitir selección
}

export interface ProductoPedido {
  producto_id: string; // ID del producto
  cantidad: number;    // Cantidad del producto
  nota: string;        // Nota obligatoria
}
