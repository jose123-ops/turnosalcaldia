import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'control', pathMatch: 'full' },
  { path: 'control', loadChildren: () => import('./pages/control/control.module').then(m => m.ControlPageModule) },
  { path: 'pantalla', loadChildren: () => import('./pages/pantalla/pantalla.module').then(m => m.PantallaPageModule) }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
