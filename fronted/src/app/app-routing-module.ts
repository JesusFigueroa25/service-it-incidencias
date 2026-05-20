import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingPage } from './Components/landing-page/landing-page';
import { LogIn } from './Components/user/log-in/log-in';
import { Dashboard } from './Components/dashboard/dashboard';
import { UserList } from './Components/user/user-list/user-list';
import { EmployeeList } from './Components/employee/employee-list/employee-list';
import { TechnicalList } from './Components/technical/technical-list/technical-list';
import { CategoryList } from './Components/category/category-list/category-list';
import { StatusList } from './Components/status/status-list/status-list';
import { IncidenceList } from './Components/incidence/incidence-list/incidence-list';

const routes: Routes = [
  { path: '', component: LandingPage },
  { path: 'login', component: LogIn },
  { path: 'dashboard', component: Dashboard },
  { path: 'lista-usuarios', component: UserList },
  { path: 'lista-empleados', component: EmployeeList },
  { path: 'lista-tecnicos', component: TechnicalList },
  { path: 'lista-categorias', component: CategoryList },
  { path: 'lista-estados', component: StatusList },
  { path: 'lista-incidencias', component: IncidenceList },

  { path: 'nuevo-tecnicos', component: TechnicalList },
  { path: 'nuevo-categorias', component: CategoryList },
  { path: 'nuevo-estados', component: StatusList },
  { path: 'nuevo-incidencias', component: IncidenceList },

  { path: 'editar-tecnicos/:codigo', component: TechnicalList },
  { path: 'editar-categorias/:codigo', component: CategoryList },
  { path: 'editar-estados/:codigo', component: StatusList },
  { path: 'editar-incidencias/:codigo', component: IncidenceList },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
