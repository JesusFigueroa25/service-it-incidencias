import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';
import { Incidence } from '../../models/incidence';
import { IncidenceService } from '../../services/incidence.service';
import { TechnicalService } from '../../services/technical.service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  totalIncidencias: number = 0;
  totalTecnicos: number = 0;
  totalEmpleados: number = 0;
  incidenciasPendientes: number = 0;
  ultimasIncidencias: Incidence[] = [];

  constructor(
    private incidenciaService: IncidenceService,
    private technicalService: TechnicalService,
    private employeeService: EmployeeService,
    private cdr: ChangeDetectorRef,  
  ) {}

  ngOnInit(): void {
    this.cargarEstadisticas();
  }
  cargarEstadisticas(): void {
    this.incidenciaService.listar().subscribe({
      next: (data) => {
        this.totalIncidencias = data.length;
        this.incidenciasPendientes = data.filter((i) => i.status.name !== 'Cerrada').length;
        this.ultimasIncidencias = data.slice(-3).reverse();
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });

    this.technicalService.listar().subscribe((data) => {
      this.totalTecnicos = data.length;
      this.cdr.detectChanges();
    });

    this.employeeService.listar().subscribe((data) => {
      this.totalEmpleados = data.length;
      this.cdr.detectChanges();
    });
  }
}
