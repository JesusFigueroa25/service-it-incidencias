import { Component, EventEmitter, Output, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { ServerError } from '../../../models/server-error';
import { StatusService } from '../../../services/status.service';
import { Status } from '../../../models/status';

@Component({
  selector: 'app-status-new',
  standalone: false,
  templateUrl: './status-new.html',
  styleUrl: './status-new.css',
})
export class StatusNew {
  @Input() idStatus!: number;
  @Output() register = new EventEmitter<void>();

  detalleForm!: FormGroup;
  noExiste: boolean = false;

  constructor(
    private estadoService: StatusService,
    private formBuilder: FormBuilder,
    private enrutador: Router,
    private _snackBar: MatSnackBar,
  ) {}

  ngOnInit() {
    this.carga();
  }

  registra() {
    const tecnico: Status = {
      id: parseInt(this.detalleForm.get('id')!.value),
      name: this.detalleForm.get('name')!.value,
      description: this.detalleForm.get('description')!.value,
    };
    if (this.idStatus != 0) {
      this.estadoService.actualizar(tecnico).subscribe({
        next: () => {
          this._snackBar.open('El objeto se actualizó', 'Ok', {
            duration: 1000,
          });
          this.enrutador.navigate(['/lista-estados']);
        },
        error: (err) => {
          console.log(err);
        },
      });
    } else {
      this.estadoService.registrar(tecnico).subscribe({
        next: () => {
          this._snackBar.open('El objeto se registró', 'Ok', {
            duration: 1000,
          });
          this.enrutador.navigate(['/lista-estados']);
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

    if (this.idStatus != 0 && this.idStatus != undefined) {
      this.estadoService.buscar(this.idStatus).subscribe({
        next: (data: Status) => {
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
      this.idStatus = 0;
      this.detalleForm.get('id')?.setValue(this.idStatus);
    }
  }

  cancelar() {
    this.register.emit();
  }
}
