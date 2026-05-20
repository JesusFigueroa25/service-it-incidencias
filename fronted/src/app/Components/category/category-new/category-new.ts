import { Component, EventEmitter, Output, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { ServerError } from '../../../models/server-error';
import { CategoryService } from '../../../services/category.service';
import { Category } from '../../../models/category';

@Component({
  selector: 'app-category-new',
  standalone: false,
  templateUrl: './category-new.html',
  styleUrl: './category-new.css',
})
export class CategoryNew {
  @Input() idCategory!: number;
  @Output() register = new EventEmitter<void>();

  detalleForm!: FormGroup;
  noExiste: boolean = false;

  constructor(
    private categoriaService: CategoryService,
    private formBuilder: FormBuilder,
    private enrutador: Router,
    private _snackBar: MatSnackBar,
  ) {}

  ngOnInit() {
    this.carga();
  }

  registra() {
    const categoria: Category = {
      id: parseInt(this.detalleForm.get('id')!.value),
      name: this.detalleForm.get('name')!.value,
      description: this.detalleForm.get('description')!.value,
    };
    if (this.idCategory != 0) {
      this.categoriaService.actualizar(categoria).subscribe({
        next: () => {
          this._snackBar.open('El objeto se actualizó', 'Ok', {
            duration: 1000,
          });
          this.enrutador.navigate(['/lista-categorias']);
        },
        error: (err) => {
          console.log(err);
        },
      });
    } else {
      this.categoriaService.registrar(categoria).subscribe({
        next: () => {
          this._snackBar.open('El objeto se registró', 'Ok', {
            duration: 1000,
          });
          this.enrutador.navigate(['/lista-categorias']);
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
    this.register.emit();
  }

  carga() {
    this.detalleForm = this.formBuilder.group({
      id: [''],
      name: ['', [Validators.required, Validators.maxLength(100), Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.maxLength(500), Validators.minLength(1)]],
    });

    //this.idLevel = this.ruta.snapshot.params['codigo'];

    if (this.idCategory != 0 && this.idCategory != undefined) {
      this.categoriaService.buscar(this.idCategory).subscribe({
        next: (data: Category) => {
          this.detalleForm.get('id')?.setValue(data.id);
          this.detalleForm.get('name')?.setValue(data.name);
          this.detalleForm.get('description')?.setValue(data.description);
        },
        error: (err: ServerError) => {
          if (err.status == 404) {
            this.noExiste = true;
          }
          console.log(err);
        },
      });
    } else {
      this.idCategory = 0;
      this.detalleForm.get('id')?.setValue(this.idCategory);
    }
  }

  cancelar() {
    this.register.emit();
  }
}
