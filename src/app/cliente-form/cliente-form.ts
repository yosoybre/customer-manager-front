import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ClienteService, mensajeDeError } from '../services/cliente.service';
import { NotificacionService } from '../services/notificacion.service';

@Component({
  selector: 'app-cliente-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './cliente-form.html',
})
export class ClienteForm implements OnInit {
  private readonly service = inject(ClienteService);
  private readonly notificacion = inject(NotificacionService);
  private readonly router = inject(Router);

  readonly id = input<string>(); // viene de la ruta

  readonly error = signal('');
  readonly cargando = signal(false);
  readonly guardando = signal(false);

  private readonly conTexto = [Validators.required, Validators.pattern(/\S/)];

  readonly form = inject(FormBuilder).nonNullable.group({
    nombre_completo: ['', this.conTexto],
    email: ['', [Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]],
    telefono: [''],
    empresa: ['', this.conTexto],
  });

  ngOnInit() {
    const id = this.id();
    if (!id) return;

    this.cargando.set(true);
    this.service.obtener(Number(id)).subscribe({
      next: (cliente) => {
        this.form.patchValue({ ...cliente, telefono: cliente.telefono ?? '' });
        this.cargando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(mensajeDeError(e));
        this.form.disable();
        this.cargando.set(false);
      },
    });
  }

  invalido(campo: 'nombre_completo' | 'email' | 'empresa') {
    const control = this.form.controls[campo];
    return control.touched && control.invalid;
  }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const id = this.id();
    const datos = this.form.getRawValue();
    const peticion = id
      ? this.service.actualizar(Number(id), datos)
      : this.service.crear(datos);

    this.error.set('');
    this.guardando.set(true);
    peticion.subscribe({
      next: () => {
        this.notificacion.mostrar(
          id ? 'Cliente actualizado correctamente' : 'Cliente creado correctamente',
        );
        this.router.navigate(['/clientes']);
      },
      error: (e: HttpErrorResponse) => {
        this.guardando.set(false);
        this.error.set(mensajeDeError(e));
      },
    });
  }
}