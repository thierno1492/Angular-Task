import { Component } from '@angular/core';
import { EncabezadoComponent } from "./encabezado/encabezado.component";
import { UsuarioComponent } from "./usuario/usuario.component";
import { USUARIOS_FALSOS } from './usuario/usuarios-falsos';
import { TareasComponent } from './tareas/tareas.component';

@Component({
  selector: 'app-root',
  imports: [EncabezadoComponent, UsuarioComponent,TareasComponent],
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  usuario = USUARIOS_FALSOS
  idUsuarioSeleccionado ?:  string;

  get usuarioSelecionado(){
    return this.usuario.find((u) => u.id === this.idUsuarioSeleccionado)!;
  }

  alSelecionarUsuario(id:string){
    this.idUsuarioSeleccionado = id;
  }
}
