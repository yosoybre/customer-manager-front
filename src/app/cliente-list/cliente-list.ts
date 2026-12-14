import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cliente } from '../models/cliente';
import { ClienteService, mensajeDeError } from '../services/cliente.service';
import { NotificacionService } from '../services/notificacion.service';

@Component({
  selector: 'app-cliente-list',
  imports: [RouterLink],
  templateUrl: './cliente-list.html',
})
export class ClienteList {
  private readonly service = inject(ClienteService);
  private readonly notificacion = inject(NotificacionService);

  readonly clientes = signal<Cliente[]>([]);
  readonly cargando = signal(true);
  readonly error = signal('');

  constructor() {
    this.cargar();
  }

  cargar() {
    this.service.listar().subscribe({
      next: (clientes) => {
        this.clientes.set(clientes);
        this.cargando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(mensajeDeError(e));
        this.cargando.set(false);
      },
    });
  }

  eliminar(cliente: Cliente) {
    if (!confirm(`¿Eliminar a ${cliente.nombre_completo}?`)) return;

    this.service.eliminar(cliente.id).subscribe({
      next: (respuesta) => {
        this.notificacion.mostrar(respuesta.mensaje);
        this.error.set('');
        this.cargar();
      },
      error: (e: HttpErrorResponse) => this.error.set(mensajeDeError(e)),
    });
  }
}