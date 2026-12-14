import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cliente } from '../models/cliente';
import { ClienteService, mensajeDeError } from '../services/cliente.service';

@Component({
  selector: 'app-cliente-detail',
  imports: [RouterLink],
  templateUrl: './cliente-detail.html',
})
export class ClienteDetail implements OnInit {
  private readonly service = inject(ClienteService);

  readonly id = input.required<string>(); // viene de la ruta
  readonly cliente = signal<Cliente | null>(null);
  readonly error = signal('');

  ngOnInit() {
    this.service.obtener(Number(this.id())).subscribe({
      next: (cliente) => this.cliente.set(cliente),
      error: (e: HttpErrorResponse) => this.error.set(mensajeDeError(e)),
    });
  }
}