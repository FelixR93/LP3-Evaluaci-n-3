import { Routes } from '@angular/router';

// Importamos los componentes de las rutas
import { VisitaFormComponent } from './components/visita-form-component/visita-form-component';
import { VisitaListaComponent } from './components/visita-lista-component/visita-lista-component';

export const routes: Routes = [
  // Ruta por defecto, nos redirige al formulario de nueva visita
  { path: '', redirectTo: 'visitas/nueva', pathMatch: 'full' },

  // Nuestra ruta para el formulario de registro de visitas
  { path: 'visitas/nueva', component: VisitaFormComponent },

  // Nuestra ruta para ver el listado de visitas
  { path: 'visitas', component: VisitaListaComponent }
];
