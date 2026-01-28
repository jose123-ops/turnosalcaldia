import { Component } from '@angular/core';
import { TurnoService } from '../../services/turnos.service';

@Component({
  selector: 'app-control',
  standalone: false,
  templateUrl: './control.page.html',
})
export class ControlPage {

  prefijo = '';
  ultimo = '';
   ultimoTurno: string = '---'; // variable para mostrar en pantalla
  constructor(private turnoService: TurnoService) {}
  
  async nuevoTurno() {
  const turno = await this.turnoService.generarTurno('A'); // aún puedes usar prefijo
  const numero = parseInt(turno.replace(/\D/g, ''), 10);
  const mensaje = new SpeechSynthesisUtterance(
    `Número ${numero}, acercarse a registro`
  );
    this.ultimoTurno = numero.toString(), // solo números en pantalla

  mensaje.lang = 'es-ES';
  mensaje.rate = 0.9;
  mensaje.volume = 1;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(mensaje);
}

async repetirTurno() {
  const turno = this.turnoService.getUltimoTurno();
  if (turno && turno !== '---') {
    const numero = parseInt(turno.replace(/\D/g, ''), 10);
    const mensaje = new SpeechSynthesisUtterance(
      `Número ${numero}, acercarse a registro`
    );
       this.ultimoTurno = numero.toString(), // solo números en pantalla
    
    mensaje.lang = 'es-ES';
    mensaje.rate = 0.9;
    mensaje.volume = 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(mensaje);
  }
}

async reiniciarContador() {
  if (confirm('¿Seguro que deseas reiniciar el contador?')) {
    await this.turnoService.reiniciarContador();
    this.ultimoTurno = '---'; // actualiza ControlPage también
  }
}
}
