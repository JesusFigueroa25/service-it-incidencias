import { Component, signal } from '@angular/core';

interface SideNavToggle {
  screenWidth: number;
  collapsed: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App {
  protected readonly titulo = signal('nesfronted');
  guia = signal<string>('');
  title = signal('nesfronted');
  isSideNavCollapsed = signal(false);
  screenWidth = signal(0);

  ngOnInit() {
    if (typeof localStorage !== 'undefined') {
      const id = localStorage.getItem('id');
      this.guia.set(id !== null ? 'logeado' : 'landing-page');
    }
    console.log('Guia actual: ', this.guia());
  }

  onToggleSideNav(data: SideNavToggle): void {
    this.screenWidth.set(data.screenWidth);
    this.isSideNavCollapsed.set(data.collapsed);
  }

  habilitarContenido() {
    this.guia.set('logeado');
    console.log('Guia actual: ', this.guia());
  }

  habilitarLogearse() {
    this.guia.set('logearse');
    console.log('Guia actual: ', this.guia());
  }

  habilitarLandingPage() {
    this.guia.set('landing-page');
    console.log('Guia actual: ', this.guia());
  }
}
