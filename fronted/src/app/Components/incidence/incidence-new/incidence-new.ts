import { Component, EventEmitter, Output, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IncidenceService } from '../../../services/incidence.service';

import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { Technical } from '../../../models/technical';
import { ServerError } from '../../../models/server-error';
import { Incidence } from '../../../models/incidence';
import { Employee } from '../../../models/employee';
import { Status } from '../../../models/status';
import { Category } from '../../../models/category';
import { EmployeeService } from '../../../services/employee.service';
import { TechnicalService } from '../../../services/technical.service';
import { StatusService } from '../../../services/status.service';
import { CategoryService } from '../../../services/category.service';

@Component({
  selector: 'app-incidence-new',
  standalone: false,
  templateUrl: './incidence-new.html',
  styleUrl: './incidence-new.css',
})
export class IncidenceNew {
  @Input() idIncidence!: number;
  @Output() register = new EventEmitter<void>();

  detalleForm!: FormGroup;
  noExiste: boolean = false;

  empleados: Employee[] = [];
  tecnicos: Technical[] = [];
  estados: Status[] = [];
  categorias: Category[] = [];

  constructor(
    private incidenciaService: IncidenceService,
    private employeeService: EmployeeService,
    private technicalService: TechnicalService,
    private statusService: StatusService,
    private categoryService: CategoryService,
    private formBuilder: FormBuilder,
    private enrutador: Router,
    private _snackBar: MatSnackBar,
  ) {}

  ngOnInit() {
    this.cargarCatalogos();
    this.carga();
  }

  cargarCatalogos() {
    this.employeeService.listar().subscribe((data) => (this.empleados = data));
    this.technicalService.listar().subscribe((data) => (this.tecnicos = data));
    this.statusService.listar().subscribe((data) => (this.estados = data));
    this.categoryService.listar().subscribe((data) => (this.categorias = data));
  }

  registra() {
    const incidencia: Incidence = {
      id: parseInt(this.detalleForm.get('id')!.value),
      titulo: this.detalleForm.get('titulo')!.value,
      description: this.detalleForm.get('description')!.value,
      creationDate: this.detalleForm.get('creationDate')!.value,
      updateDate: this.detalleForm.get('updateDate')!.value,
      employee: { id: this.detalleForm.get('employee')!.value } as Employee,
      technical: { id: this.detalleForm.get('technical')!.value } as Technical,
      status: { id: this.detalleForm.get('status')!.value } as Status,
      category: { id: this.detalleForm.get('category')!.value } as Category,
    };

    if (this.idIncidence != 0) {
      this.incidenciaService.actualizar(incidencia).subscribe({
        next: () => {
          this._snackBar.open('La incidencia se actualizó', 'Ok', { duration: 1000 });
          this.enrutador.navigate(['/lista-incidencias']);
        },
        error: (err) => console.log(err),
      });
    } else {
      this.incidenciaService.registrar(incidencia).subscribe({
        next: () => {
          this._snackBar.open('La incidencia se registró', 'Ok', { duration: 1000 });
          this.enrutador.navigate(['/lista-incidencias']);
        },
        error: (err) => console.log(err),
      });
    }
    this.register.emit();
  }

  carga() {
    this.detalleForm = this.formBuilder.group({
      id: [''],
      titulo: ['', [Validators.required, Validators.maxLength(100), Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.maxLength(500), Validators.minLength(5)]],
      creationDate: ['', [Validators.required, Validators.maxLength(500), Validators.minLength(5)]],
      updateDate: ['', [Validators.required, Validators.maxLength(500), Validators.minLength(3)]],
      employee: ['', [Validators.required]],
      technical: ['', [Validators.required]],
      status: ['', [Validators.required]],
      category: ['', [Validators.required]],
    });

    //this.idLevel = this.ruta.snapshot.params['codigo'];

    if (this.idIncidence != 0 && this.idIncidence != undefined) {
      this.incidenciaService.buscar(this.idIncidence).subscribe({
        next: (data: Incidence) => {
          this.detalleForm.get('id')?.setValue(data.id);
          this.detalleForm.get('titulo')?.setValue(data.titulo);
          this.detalleForm.get('description')?.setValue(data.description);
          this.detalleForm.get('creationDate')?.setValue(data.creationDate);
          this.detalleForm.get('updateDate')?.setValue(data.updateDate);
          this.detalleForm.get('employee')?.setValue(data.employee.id);
          this.detalleForm.get('technical')?.setValue(data.technical.id);
          this.detalleForm.get('status')?.setValue(data.status.id);
          this.detalleForm.get('category')?.setValue(data.category.id);
        },
        error: (err: ServerError) => {
          if (err.status == 404) {
            this.noExiste = true;
          }
          console.log(err);
        },
      });
    } else {
      this.idIncidence = 0;
      this.detalleForm.get('id')?.setValue(this.idIncidence);
    }
  }

  cancelar() {
    this.register.emit();
  }
}
