import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors } from '@angular/common/http';
// Ajusta la ruta según dónde se creó el archivo (usualmente está en la carpeta helpers)
import { authInterceptor } from './helpers/auth-interceptor';

import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { CommonModule } from '@angular/common'; // Para el ngSwitch
import { MatDialogModule } from '@angular/material/dialog'; // Para mat-dialog-content

import { MaterialModule } from './material/material-module';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSortModule } from '@angular/material/sort';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';
import { LogIn } from './Components/user/log-in/log-in';
import { LandingPage } from './Components/landing-page/landing-page';
import { Dashboard } from './Components/dashboard/dashboard';
import { Body } from './Components/body/body';
import { Sidenav } from './Components/sidenav/sidenav';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { EmployeeList } from './Components/employee/employee-list/employee-list';
import { TechnicalList } from './Components/technical/technical-list/technical-list';
import { TechnicalNew } from './Components/technical/technical-new/technical-new';
import { CategoryList } from './Components/category/category-list/category-list';
import { CategoryNew } from './Components/category/category-new/category-new';
import { StatusList } from './Components/status/status-list/status-list';
import { StatusNew } from './Components/status/status-new/status-new';
import { IncidenceList } from './Components/incidence/incidence-list/incidence-list';
import { IncidenceNew } from './Components/incidence/incidence-new/incidence-new';
import { UserList } from './Components/user/user-list/user-list';
import { Add } from './Components/add/add';
import { Confirm } from './Components/confirm/confirm';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';

@NgModule({
  declarations: [
    App,
    LogIn,
    LandingPage,
    Dashboard,
    Body,
    Sidenav,
    EmployeeList,
    TechnicalList,
    TechnicalNew,
    CategoryList,
    CategoryNew,
    StatusList,
    StatusNew,
    IncidenceList,
    IncidenceNew,
    UserList,
    Add,
    Confirm,
  ],
  imports: [
    BrowserModule,
    MatDatepickerModule,
    MatNativeDateModule,
    AppRoutingModule,
    MaterialModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    FormsModule,
    MatRadioModule,
    BrowserAnimationsModule,
    CommonModule, 
    MatDialogModule,
    MatListModule,
    MatIconModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
    provideAnimationsAsync(),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
  bootstrap: [App],
})
export class AppModule {}
