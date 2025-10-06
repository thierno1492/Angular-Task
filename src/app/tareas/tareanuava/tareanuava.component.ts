import { Component,EventEmitter,Output,Input, inject } from '@angular/core';
import { NuevaTareaInfo, type Tarea } from '../tarea/tarea.model';
import { FormsModule } from '@angular/forms';
import { TareaService } from '../tarea/tareas.services';
@Component({
  selector: 'app-tareanuava',
  imports: [FormsModule],
  templateUrl: './tareanuava.component.html',
  styleUrl: './tareanuava.component.css'
})
export class TareanuavaComponent {
  @Input() tarea ?: Tarea;
  @Input({required:true}) idUsuario!:string;
@Output() cerrar = new EventEmitter<void>();

/* alCrearNuevaTarea() {
  this.nuevaTarea.emit();
} */

  private tareaService = inject(TareaService);

  tituloIngresado  = '';
  resumenIngresado = '';
  fechaIngresado = '';

  alcancelar(){
this.cerrar.emit();
  }
  alEnviar(){
   this.tareaService.aregarTarea({
    titulo: this.tituloIngresado,
    resumen: this.resumenIngresado,
    fecha: this.fechaIngresado
   },this.idUsuario);
this.cerrar.emit();
  }
}
