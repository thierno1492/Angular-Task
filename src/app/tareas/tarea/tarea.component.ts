import { Component,Input , inject} from '@angular/core';
import {type Tarea } from './tarea.model';
import { TarjetaComponent } from "../../compartida/tarjeta/tarjeta.component";
import { DatePipe } from '@angular/common';
import { TareaService } from './tareas.services';

@Component({
  selector: 'app-tarea',
  imports: [TarjetaComponent, DatePipe],
  templateUrl: './tarea.component.html',
  styleUrl: './tarea.component.css'
})
export class TareaComponent {
@Input({required:true}) tarea !: Tarea ;


private tareaService = inject(TareaService);

alCompletarTarea(){
  this.tareaService.eliminarTarea(this.tarea.id);
}


}
