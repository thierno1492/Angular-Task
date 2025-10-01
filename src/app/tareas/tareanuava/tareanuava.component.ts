import { Component,EventEmitter,Output,Input } from '@angular/core';
import { NuevaTareaInfo, type Tarea } from '../tarea/tarea.model';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-tareanuava',
  imports: [FormsModule],
  templateUrl: './tareanuava.component.html',
  styleUrl: './tareanuava.component.css'
})
export class TareanuavaComponent {
  @Input() tarea ?: Tarea;
@Output() cancelar = new EventEmitter<void>();
@Output() agregar = new EventEmitter<NuevaTareaInfo>();
/* alCrearNuevaTarea() {
  this.nuevaTarea.emit();
} */

  tituloIngresado  = '';
  resumenIngresado = '';
  fechaIngresado = '';

  alcancelar(){
this.cancelar.emit();
  }
  alEnviar(){
    this.agregar.emit({
      titulo: this.tituloIngresado,
      resumen: this.resumenIngresado,
      fecha: this.fechaIngresado
    });

  }
}
