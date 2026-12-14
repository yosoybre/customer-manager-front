import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Cliente, ClienteDatos } from '../models/cliente';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:3000/clientes';

  listar() {
    return this.http.get<Cliente[]>(this.url);
  }

  obtener(id: number) {
    return this.http.get<Cliente>(`${this.url}/${id}`);
  }

  crear(datos: ClienteDatos) {
    return this.http.post<Cliente>(this.url, datos);
  }

  actualizar(id: number, datos: ClienteDatos) {
    return this.http.put<Cliente>(`${this.url}/${id}`, datos);
  }

  eliminar(id: number) {
    return this.http.delete<{ mensaje: string }>(`${this.url}/${id}`);
  }
}

export function mensajeDeError(error: HttpErrorResponse): string {
  if (error.status === 0) return 'No se pudo conectar con la API';
  return error.error?.errores?.join(', ') ?? error.error?.mensaje ?? 'Ocurrió un error';
}