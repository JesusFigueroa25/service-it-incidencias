import { Component, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Confirm } from '../../confirm/confirm';
import { Add } from '../../add/add';
import { Incidence } from '../../../models/incidence';
import { IncidenceService } from '../../../services/incidence.service';

@Component({
  selector: 'app-incidence-list',
  standalone: false,
  templateUrl: './incidence-list.html',
  styleUrl: './incidence-list.css',
})
export class IncidenceList {
  displayedColumns: string[] = [
    'id',
    'titulo',
    'description',
    'creationDate',
    'updateDate',
    'employee',
    'technical',
    'status',
    'category',
    'acciones',
  ];

  dsList = new MatTableDataSource<Incidence>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private incidenciaService: IncidenceService,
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
    this.incidenciaService.listar().subscribe({
      next: (data: Incidence[]) => {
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
        this.incidenciaService.eliminar(id).subscribe({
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
    const dialogRef = this.dialog.open(Add, { data: { id: 0, option: 'incidencias' } });
    dialogRef.afterClosed().subscribe((result) => {
      if (!result) this.enrutador.navigate(['lista-incidencias']);
    });
  }

  actualizar(id: string) {
    const dialogRef = this.dialog.open(Add, { data: { id: id, option: 'incidencias' } });
    dialogRef.afterClosed().subscribe((result) => {
      if (!result) this.enrutador.navigate(['/lista-incidencias']);
    });
  }
}
