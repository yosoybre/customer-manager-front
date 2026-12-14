# Customer Manager - Frontend

Gestor de clientes en Angular 22 y TypeScript.

Este proyecto **necesita la API**, que está en otro repositorio:
https://github.com/yosoybre/customer-manager-api

**Orden:** primero levanta la API y después este proyecto, cada uno en su terminal.

## Requisitos

- Node.js 24.15 o superior de la versión 24 (probado con v24.22.0)
- Git

## Instalación y ejecución

```bash
git clone https://github.com/yosoybre/customer-manager-front.git
cd customer-manager-front
npm install
npm start
```

Abrir http://localhost:4200

## Vistas

| Ruta | Vista |
|---|---|
| /clientes | Lista y eliminar |
| /clientes/nuevo | Crear |
| /clientes/:id | Detalle |
| /clientes/:id/editar | Editar |

## Decisiones técnicas

- Angular CLI, que usa Vite en su servidor de desarrollo.
- Bootstrap y Bootstrap Icons para una interfaz clara con poco CSS.
- Un solo componente de formulario para crear y editar, según la ruta.
- Formularios reactivos para validar antes de enviar.
- Un servicio concentra las llamadas HTTP.