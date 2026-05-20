import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'app-confirm',
  standalone: false,
  templateUrl: './confirm.html',
  styleUrl: './confirm.css',
})
export class Confirm {
  constructor(public dialogRef: MatDialogRef<Confirm>) {}

  cancelar() {
    this.dialogRef.close(false);
  }
  confirmar() {
    this.dialogRef.close(true);
  }
}
