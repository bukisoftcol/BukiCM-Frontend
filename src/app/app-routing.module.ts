import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

const routes: Routes = [
  { path: "", pathMatch: "full", redirectTo: "login" },
  {
    path: "",
    loadChildren: () =>
      import("./modules/auth/auth.module").then((m) => m.AuthModule),
  },
  {
    path: "home",
    loadChildren: () =>
      import("./modules/home/home.module").then((m) => m.HomeModule),
  },
  {
    path: "users",
    loadChildren: () =>
      import("./modules/users/users.module").then((m) => m.UsersModule),
  },
  {
    path: "customers",
    loadChildren: () =>
      import("./modules/customers/customers.module").then(
        (m) => m.CustomersModule
      ),
  },
  {
    path: "new-credit",
    loadChildren: () =>
      import("./modules/new-credit/new-credit.module").then(
        (m) => m.NewCreditModule
      ),
  },
  {
    path: "report-daily",
    loadChildren: () =>
      import("./modules/report-daily/report-daily.module").then(
        (m) => m.ReportDailyModule
      ),
  },
  {
    path: "basis-daily",
    loadChildren: () =>
      import("./modules/basis-day/basis-day.module").then(
        (m) => m.BasisDayModule
      ),
  },
  {
    path: "expenses",
    loadChildren: () =>
      import("./modules/expenses/expenses.module").then(
        (m) => m.ExpensesModule
      ),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
