import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VisitasService } from '../../services/visitas-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-visita-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './visita-form-component.html',
  styleUrl: './visita-form-component.scss'
})
export class VisitaFormComponent {

  // Nuestra estructura del formulario
  visitaForm: FormGroup;

  // Mensaje que se muestra cuando se registra con éxito
  mensajeExito: string = '';

  constructor(
    private fb: FormBuilder,          // Para crear el formulario
    private visitasService: VisitasService // para llamar al backend
  ) {
    // definimos el formulario con campos y validaciones requeridas
    this.visitaForm = this.fb.group({
      nombre: ['', Validators.required],
      motivo: ['', Validators.required]
    });
  }

  // Utilizamos el getter para acceder a los controles desde la plantilla
  get f() {
    return this.visitaForm.controls;
  }

  // Se ejecuta al enviar el formulario
  onSubmit(): void {
    // Si el formulario está inválido, se marcan todos los campos como tocados
    if (this.visitaForm.invalid) {
      this.visitaForm.markAllAsTouched();
      return;
    }

    // Obtenemos los valores del formulario
    const datos = this.visitaForm.value;

    // Llamamos al backend para crear la visita
    this.visitasService.crearVisita(datos).subscribe({
      next: (respuesta) => {
        // Mensaje de éxito
        this.mensajeExito = respuesta.mensaje || 'Visita registrada correctamente';
        // Limpiamos el formulario
        this.visitaForm.reset();
      },
      error: (error) => {
        console.error('Error al registrar visita', error);
        this.mensajeExito = 'Ocurrió un error al registrar la visita';
      }
    });
  }
}
