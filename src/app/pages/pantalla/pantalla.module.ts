import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { PantallaPageRoutingModule } from './pantalla-routing.module';
import { PantallaPage } from './pantalla.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    PantallaPageRoutingModule
  ],
  declarations: [PantallaPage]
})
export class PantallaPageModule {}
