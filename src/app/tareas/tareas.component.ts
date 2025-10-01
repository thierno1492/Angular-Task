import { Component,Input } from '@angular/core';
import { TareaComponent } from "./tarea/tarea.component";
import { TareanuavaComponent } from "./tareanuava/tareanuava.component";
import { NuevaTareaInfo } from './tarea/tarea.model';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [TareaComponent, TareanuavaComponent],
  templateUrl: './tareas.component.html',
  styleUrl: './tareas.component.css'
})
export class TareasComponent {
@Input()nombre ?: string;
@Input({required:true})idUsuario ?: string;
estaAgranadotareaNueva = false;
tareasFalses = [
  {
    id: 't1',
    idUsuario: 'u1',
    titulo: 'Dominar Angular',
    resumen: 'Apreder todas las características básicas y avanzasAngular cómo apicarlas.',
    expira: '2025-01-01'
  },
  {
    id: 't2',
    idUsuario: 'u3',
    titulo: 'Crear el primer prototipo',
    resumen: 'Crear el primer prototipo del sitio web de la tienda',
    expira: '2025-11-05',
  },
  {
    id: 't3',
    idUsuario: 'u3',
    titulo: 'Preparar la plantilla del carrito',
    resumen: 'Preparar y describir una plantilla de carrito de compras de la tienda online',
    expira: '2025-05-16',
  },
]
get tareasUsuario(){
  return this.tareasFalses.filter((tarea) =>  tarea.idUsuario   === this.idUsuario );
}

alCompletarTarea(id:string){
this.tareasFalses = this.tareasFalses.filter((tarea) => tarea.id !== id);
}
alIniciarNuevaTarea(){
  this.estaAgranadotareaNueva = true;

}
alCancellarTarea(){
  this.estaAgranadotareaNueva = false;
}


alAgregartarea(infonTareaNueva: NuevaTareaInfo){
  this.tareasFalses.push({
    id: Math.random().toString(),
    idUsuario: this.idUsuario!,
    titulo: infonTareaNueva.titulo,
    resumen: infonTareaNueva.resumen,
    expira: infonTareaNueva.fecha
  })
  this.estaAgranadotareaNueva = false;
}
}

