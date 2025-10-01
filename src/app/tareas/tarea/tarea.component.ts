import { Component,Input ,EventEmitter, Output} from '@angular/core';
import {type Tarea } from './tarea.model';
import { TarjetaComponent } from "../../compartida/tarjeta/tarjeta.component";
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-tarea',
  imports: [TarjetaComponent, DatePipe],
  templateUrl: './tarea.component.html',
  styleUrl: './tarea.component.css'
})
export class TareaComponent {
@Input({required:true}) tarea ?: Tarea ;
@Output() terminada = new EventEmitter<string>();

alCompletarTarea(){
  if(this.tarea){
    this.terminada.emit(this.tarea.id);
  }
}
}
