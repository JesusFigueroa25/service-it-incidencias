import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-landing-page',
  standalone: false,
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {
  @Output() logearse = new EventEmitter<void>();
  @Output() registrarse = new EventEmitter<void>();

  irALogear() {
    this.logearse.emit();
  }
  //irARegistrar() {
  //  this.registrarse.emit();
  //}
}
