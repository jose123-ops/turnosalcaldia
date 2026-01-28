import { Component, OnDestroy } from '@angular/core';
import { TurnoService } from '../../services/turnos.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-pantalla',
  templateUrl: './pantalla.page.html',
  standalone: false,
  styleUrls: ['./pantalla.page.scss'],
})
export class PantallaPage implements OnDestroy {

  turnoActual = '---';
   ultimoMensaje = '';
  private sub!: Subscription;

  constructor(private turnoService: TurnoService) {
  // Escucha nuevos turnos
  this.sub = this.turnoService.turno$.subscribe(turno => {
    if (turno && turno !== this.turnoActual) {
      const numero = parseInt(turno.replace(/\D/g, ''), 10);
    this.turnoActual = numero.toString(); // solo números en pantalla

    // La voz puede seguir usando el turno completo si quieres
    this.leerTurno(turno);
    }
  });

  // Escucha repetición
  this.turnoService.repetir$.subscribe(turno => {
    if (turno) {
      this.leerTurno(turno);
    }
  });
}

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  // 🗣️ LECTURA PERSONALIZADA
  private leerTurno(turno: string) {
  if (!('speechSynthesis' in window)) return;

  const texto = this.formatearTurno(turno);
  this.ultimoMensaje = texto; // 👈 se guarda

  const mensaje = new SpeechSynthesisUtterance(texto);
  mensaje.lang = 'es-ES';
  mensaje.rate = 0.9;
  mensaje.volume = 1;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(mensaje);
}


  // Convierte A005 → "Número A cero cero cinco, acercarse a registro"
private formatearTurno(turno: string): string {
  const numero = parseInt(turno.replace(/\D/g, ''), 10);

  return `Número ${this.numeroATexto(numero.toString())}, por favor acercarse a registro`;
}


  private numeroATexto(n: string): string {
    const mapa: any = {
      '0': 'cero',
      '1': 'uno',
      '2': 'dos',
      '3': 'tres',
      '4': 'cuatro',
      '5': 'cinco',
      '6': 'seis',
      '7': 'siete',
      '8': 'ocho',
      '9': 'nueve',
    };
    return mapa[n] || n;
  }

  pantallaCompleta() {
    document.documentElement.requestFullscreen?.();
  }
  repetirTurno() {
  if (!this.ultimoMensaje) return;

  const mensaje = new SpeechSynthesisUtterance(this.ultimoMensaje);
  mensaje.lang = 'es-ES';
  mensaje.rate = 0.9;
  mensaje.volume = 1;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(mensaje);
}


}

