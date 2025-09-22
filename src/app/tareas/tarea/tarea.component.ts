import { Component,Input } from '@angular/core';
type Tarea ={

    id: string;
    idUsuario:string
    titulo:string
    resumen:string
    expira:string

}
@Component({
  selector: 'app-tarea',
  imports: [],
  templateUrl: './tarea.component.html',
  styleUrl: './tarea.component.css'
})
export class TareaComponent {
@Input({required:true}) tarea ?: Tarea ;
}
