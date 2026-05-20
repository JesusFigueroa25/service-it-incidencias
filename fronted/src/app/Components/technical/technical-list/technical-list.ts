import { Component, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Confirm } from '../../confirm/confirm';
import { Technical } from '../../../models/technical';
import { TechnicalService } from '../../../services/technical.service';
import { Add } from '../../add/add';

@Component({
  selector: 'app-technical-list',
  standalone: false,
  templateUrl: './technical-list.html',
  styleUrl: './technical-list.css',
})
export class TechnicalList {
  displayedColumns: string[] = ['id', 'name', 'especiality', 'acciones'];

  dsList = new MatTableDataSource<Technical>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private technicalService: TechnicalService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private enrutador: Router,
  ) {}

  ngOnInit() {
    this.cargarLista();
    this.dsList.paginator = this.paginator;
    this.dsList.sort = this.sort;
  }

  ngAfterViewInit() {
    this.dsList.paginator = this.paginator;
    this.dsList.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dsList.filter = filterValue.trim().toLowerCase();

    if (this.dsList.paginator) {
      this.dsList.paginator.firstPage();
    }
  }

  cargarLista() {
    this.technicalService.listar().subscribe({
      next: (data: Technical[]) => {
        this.dsList = new MatTableDataSource(data);
        this.dsList.paginator = this.paginator;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  eliminar(id: number) {
    let confimarEliminacion = this.dialog.open(Confirm);
    confimarEliminacion.afterClosed().subscribe((result) => {
      if (result) {
        this.technicalService.eliminar(id).subscribe({
          next: () => {
            this.cargarLista();
          },
          error: (err: HttpErrorResponse) => {
            if (err.error.status == 500) {
              this.snackBar.open('Existen entidades que dependen', 'Ok');
            }
          },
        });
      }
    });
  }

  agregar() {
    const dialogRef = this.dialog.open(Add, { data: { id: 0, option: 'tecnicos' } });
    dialogRef.afterClosed().subscribe((result) => {
      if (!result) this.enrutador.navigate(['lista-tecnicos']);
    });
  }

  actualizar(id: string) {
    const dialogRef = this.dialog.open(Add, { data: { id: id, option: 'tecnicos' } });
    dialogRef.afterClosed().subscribe((result) => {
      if (!result) this.enrutador.navigate(['/lista-tecnicos']);
    });
  }
}
