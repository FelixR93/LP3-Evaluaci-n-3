// Las importaciones que se encargan del Servicio de comunicarse con el backend
// (Express + MongoDB).

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// La interfaz para visitas
export interface Visita {
  _id?: string;
  nombre: string;
  motivo: string;
  createdAt?: string;
}

@Injectable({
  providedIn: 'root' // Servicio disponible en toda la app
})
export class VisitasService {

  // Nuestro URL del backend (ajusta el puerto del backend si usa otro)
  private apiUrl = 'http://localhost:3000/api/visitas';

  // Inyectamos HttpClient para hacer peticiones HTTP
  constructor(private http: HttpClient) { }

  // POST /api/visitas -> crear visita
  crearVisita(visita: Visita): Observable<any> {
    return this.http.post<any>(this.apiUrl, visita);
  }

  // GET /api/visitas -> obtener todas las visitas
  obtenerVisitas(): Observable<Visita[]> {
    return this.http.get<Visita[]>(this.apiUrl);
  }
}
