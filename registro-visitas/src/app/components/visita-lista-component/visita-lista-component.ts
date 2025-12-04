import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VisitasService, Visita } from '../../services/visitas-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-visita-lista',
  standalone: true,
  // Importamos CommonModule para *ngFor, *ngIf y RouterLink para el enlace
  imports: [CommonModule, RouterLink],
  templateUrl: './visita-lista-component.html',
  styleUrl: './visita-lista-component.scss'
})
export class VisitaListaComponent implements OnInit {

  // Arreglo con las visitas obtenidas del backend
  visitas: Visita[] = [];

  constructor(private visitasService: VisitasService) {}

  // Al iniciar el componente, se cargan las visitas
  ngOnInit(): void {
    this.cargarVisitas();
  }

  // Llamamos al servicio para obtener todas las visitas
  cargarVisitas(): void {
    this.visitasService.obtenerVisitas().subscribe({
      next: (data) => {
        this.visitas = data;
      },
      error: (error) => {
        console.error('Error al obtener visitas', error);
      }
    });
  }
}
