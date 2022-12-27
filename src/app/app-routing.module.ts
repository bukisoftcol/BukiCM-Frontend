import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AuthGuard } from "./core/guards/auth.guard";

const routes: Routes = [
  { path: "", pathMatch: "full", redirectTo: "login" },
  {
    path: "",
    loadChildren: () =>
      import("./modules/auth/auth.module").then((m) => m.AuthModule),
  },
  {
    canActivate: [AuthGuard],
    path: "home",
    loadChildren: () =>
      import("./modules/home/home.module").then((m) => m.HomeModule),
  },
  {
    canActivate: [AuthGuard],
    path: "users",
    loadChildren: () =>
      import("./modules/users/users.module").then((m) => m.UsersModule),
  },
  {
    canActivate: [AuthGuard],
    path: "customers",
    loadChildren: () =>
      import("./modules/customers/customers.module").then(
        (m) => m.CustomersModule
      ),
  },
  {
    canActivate: [AuthGuard],
    path: "new-credit",
    loadChildren: () =>
      import("./modules/new-credit/new-credit.module").then(
        (m) => m.NewCreditModule
      ),
  },
  {
    canActivate: [AuthGuard],
    path: "list-new-credits",
    loadChildren: () =>
      import("./modules/list-new-credits/list-new-credits.module").then(
        (m) => m.ListNewCreditsModule
      ),
  },
  {
    canActivate: [AuthGuard],
    path: "list-finished-credits",
    loadChildren: () =>
      import(
        "./modules/list-finished-credits/list-finished-credits.module"
      ).then((m) => m.ListFinishedCreditsModule),
  },
  {
    canActivate: [AuthGuard],
    path: "report-daily",
    loadChildren: () =>
      import("./modules/report-daily/report-daily.module").then(
        (m) => m.ReportDailyModule
      ),
  },
  {
    canActivate: [AuthGuard],
    path: "basis-daily",
    loadChildren: () =>
      import("./modules/basis-day/basis-day.module").then(
        (m) => m.BasisDayModule
      ),
  },
  {
    canActivate: [AuthGuard],
    path: "expenses",
    loadChildren: () =>
      import("./modules/expenses/expenses.module").then(
        (m) => m.ExpensesModule
      ),
  },
  {
    canActivate: [AuthGuard],
    path: "clavos",
    loadChildren: () =>
      import("./modules/clavos/clavos.module").then(
        (m) => m.ClavosModule
      ),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes,{ useHash: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
