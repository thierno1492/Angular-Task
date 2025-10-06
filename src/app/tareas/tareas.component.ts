import { Component,Input } from '@angular/core';
import { TareaComponent } from "./tarea/tarea.component";
import { TareanuavaComponent } from "./tareanuava/tareanuava.component";
import { NuevaTareaInfo } from './tarea/tarea.model';
import { TareaService } from './tarea/tareas.services';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [TareaComponent, TareanuavaComponent],
  templateUrl: './tareas.component.html',
  styleUrl: './tareas.component.css'
})
export class TareasComponent {
@Input()nombre ?: string;
@Input({required:true})idUsuario!: string;
estaAgranadotareaNueva = false;


constructor(private tareaService: TareaService){}


get tareasUsuario(){
  return this.tareaService.obtenerTareasDeUsuario(this.idUsuario!);

}


alIniciarNuevaTarea(){
  this.estaAgranadotareaNueva = true;

}
alCerrarTareaNueva(){
  this.estaAgranadotareaNueva = false;
}


}

