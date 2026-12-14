import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NotificacionService {
  readonly mensaje = signal('');
  private temporizador?: ReturnType<typeof setTimeout>;

  mostrar(texto: string) {
    clearTimeout(this.temporizador);
    this.mensaje.set(texto);
    this.temporizador = setTimeout(() => this.mensaje.set(''), 3000);
  }
}