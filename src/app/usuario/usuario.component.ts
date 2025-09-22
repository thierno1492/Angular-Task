import { Component,EventEmitter,Input,input,Output } from '@angular/core';

/* type Usuario ={
    id: string;
    nombre: string;
    avatar: string;
} */

    interface Usuario  {
    id: string;
    nombre: string;
    avatar: string;
  };

@Component({
  selector: 'app-usuario',
  standalone: true,
  imports: [],
  templateUrl: './usuario.component.html',
  styleUrl: './usuario.component.css'
})
export class UsuarioComponent {
 /*  @Input({required:true}) avatar!: string;
  @Input({required:true}) nombre!: string;
  @Input({required: true}) id !: string */
  @Input({required:true}) usuario !: Usuario;
  @Output() selection = new EventEmitter<string>();

  // Usa @Input() si trabajas en proyectos anteriores a Angular 16.
// Usa input() si trabajas en Angular moderno y quieres aprovechar signals.
/* avatar = input.required<string>(); */


get rutaImagen(): string {
  return '/usuarios/' + this.usuario.avatar;
}

alSeleccionarUsuario() {
  this.selection.emit(this.usuario.id);
}
}

