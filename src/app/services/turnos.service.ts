import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, get, set, onValue } from 'firebase/database';
import { BehaviorSubject, Subject } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TurnoService {

  private app = initializeApp(environment.firebaseConfig);
  private db = getDatabase(this.app);
 private ultimoTurno: string = '---';
  private turnoSubject = new BehaviorSubject<string>('---');
  turno$ = this.turnoSubject.asObservable();

  // Subject para repetir turno
  private repetirSubject = new Subject<string>();
  repetir$ = this.repetirSubject.asObservable();

  constructor() {
    const turnoRef = ref(this.db, 'turnoActual');

    onValue(turnoRef, snapshot => {
    const valor = snapshot.val() ?? '---';
    this.ultimoTurno = valor;
    this.turnoSubject.next(valor);
  });
}
    
 // Función para obtener el último turno sin cambiar Firebase
getUltimoTurno(): string {
  return this.ultimoTurno;
}

  async generarTurno(prefijo: string = '') {
    const contRef = ref(this.db, 'contador');
    const snap = await get(contRef);
    const cont = snap.val() ?? 0;

    const nuevo = `${prefijo}${(cont + 1).toString().padStart(3, '0')}`;
    await set(contRef, cont + 1);
    await set(ref(this.db, 'turnoActual'), nuevo);

    return nuevo;
  }

  async repetirTurno() {
    const turnoRef = ref(this.db, 'turnoActual');
    const snap = await get(turnoRef);
    const turno = snap.val();

    if (turno) {
      // en vez de escribir otra vez en Firebase, usamos un Subject de repetición
      this.repetirSubject.next(turno);
    }
  }

  
async reiniciarContador() {
  const contRef = ref(this.db, 'contador');
  await set(contRef, 0);              // Reinicia el contador a 0
  await set(ref(this.db, 'turnoActual'), '---'); // Pantalla muestra ---
  console.log('Contador reiniciado');
}
}
