import { Routes } from '@angular/router';
import { ClienteForm } from './cliente-form/cliente-form';
import { ClienteList } from './cliente-list/cliente-list';
import { ClienteDetail } from './cliente-detail/cliente-detail';

export const routes: Routes = [
  { path: 'clientes', component: ClienteList },
  { path: 'clientes/nuevo', component: ClienteForm },
  { path: 'clientes/:id', component: ClienteDetail },
  { path: 'clientes/:id/editar', component: ClienteForm },
  { path: '**', redirectTo: 'clientes' },
];