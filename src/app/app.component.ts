import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { ClienteService } from './services/clientes.service';
import { ClienteMonto } from './models/cliente-monto';

@Component({
  selector: 'app-root',
  standalone: true,   
  imports: [CommonModule], 
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  listaClientes: ClienteMonto[] = [];


  constructor(
    private clienteService: ClienteService,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit(): void {
    this.obtenerDatos();
  }

  obtenerDatos() {
    this.clienteService.getMontosClientes().subscribe({
      next: (data) => {
        this.listaClientes = data;       
        // 3. Forzar el refresco de la pantalla
        this.cdr.detectChanges(); 
      },
      error: (e) => console.error('Error en el servicio:', e)
    });
  }
}