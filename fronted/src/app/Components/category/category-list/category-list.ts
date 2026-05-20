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
import { Add } from '../../add/add';
import { Category } from '../../../models/category';
import { CategoryService } from '../../../services/category.service';

@Component({
  selector: 'app-category-list',
  standalone: false,
  templateUrl: './category-list.html',
  styleUrl: './category-list.css',
})
export class CategoryList {
  displayedColumns: string[] = ['id', 'name', 'description', 'acciones'];

  dsList = new MatTableDataSource<Category>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private categoryService: CategoryService,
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
    this.categoryService.listar().subscribe({
      next: (data: Category[]) => {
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
        this.categoryService.eliminar(id).subscribe({
          next: () => {
            this.cargarLista();
          },
          error: (err: HttpErrorResponse) => {
            if (err.error.status == 500) {
              this.snackBar.open('Existen entidades dependientes', 'Ok');
            }
          },
        });
      }
    });
  }

  agregar() {
    const dialogRef = this.dialog.open(Add, { data: { id: 0, option: 'categorias' } });
    dialogRef.afterClosed().subscribe((result) => {
      if (!result) this.enrutador.navigate(['lista-categorias']);
    });
  }

  actualizar(id: string) {
    const dialogRef = this.dialog.open(Add, { data: { id: id, option: 'categorias' } });
    dialogRef.afterClosed().subscribe((result) => {
      if (!result) this.enrutador.navigate(['/lista-categorias']);
    });
  }
}
