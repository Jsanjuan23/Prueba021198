import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClienteMonto } from '../models/cliente-monto';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  
  private apiUrl = 'https://silver-system-6xwqrvxqxvqcx5v6-5000.app.github.dev/clientes-montos'; 

  constructor(private http: HttpClient) { }

  getMontosClientes(): Observable<ClienteMonto[]> {
    return this.http.get<ClienteMonto[]>(this.apiUrl);
  }
}