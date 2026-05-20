import { Component, EventEmitter, Output, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { TechnicalService } from '../../../services/technical.service';
import { Technical } from '../../../models/technical';
import { ServerError } from '../../../models/server-error';



@Component({
  selector: 'app-technical-new',
  standalone: false,
  templateUrl: './technical-new.html',
  styleUrl: './technical-new.css',
})
export class TechnicalNew {
  @Input() idTechnical!: number;
  @Output() register = new EventEmitter<void>();
  
  detalleForm!: FormGroup;
  noExiste: boolean = false;

  constructor(
    private tecnicoService: TechnicalService,
    private formBuilder: FormBuilder,
    private enrutador: Router,
    private _snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.carga();
  }

  registra() {
    const tecnico: Technical = {
      id: parseInt(this.detalleForm.get('id')!.value),
      name: this.detalleForm.get('name')!.value,
      especiality: this.detalleForm.get('especiality')!.value
    };
    if (this.idTechnical != 0) {
      this.tecnicoService.actualizar(tecnico).subscribe({
        next: () => {
          this._snackBar.open('El objeto se actualizó', 'Ok', {
            duration: 1000,
          });
          this.enrutador.navigate(['/lista-tecnicos']);
        },
        error: (err) => {
          console.log(err);
        },
      });
    } else {
      this.tecnicoService.registrar(tecnico).subscribe({
        next: () => {
          this._snackBar.open('El nivel se registró', 'Ok', {
            duration: 1000,
          });
          this.enrutador.navigate(['/lista-tecnicos']);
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
      name: ['',[Validators.required, Validators.maxLength(100), Validators.minLength(3)]],
      especiality: ['',[Validators.required, Validators.maxLength(500), Validators.minLength(1)]]
    });

    //this.idLevel = this.ruta.snapshot.params['codigo'];

    if (this.idTechnical != 0 && this.idTechnical != undefined) {
      this.tecnicoService.buscar(this.idTechnical).subscribe({
        next: (data: Technical) => {
          this.detalleForm.get('id')?.setValue(data.id);
          this.detalleForm.get('name')?.setValue(data.name);
          this.detalleForm.get('especiality')?.setValue(data.especiality);
        },
        error: (err: ServerError) => {
          if (err.status == 404) {
            this.noExiste = true;
          }
          console.log(err);
        },
      });
    } else {
      this.idTechnical = 0;
      this.detalleForm.get('id')?.setValue(this.idTechnical);
    }
  }

  cancelar(){ this.register.emit(); }
}
