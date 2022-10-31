import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CustomersComponent } from "./pages/customers.component";
import { CustomersDetailsComponent } from "./pages/customers-details/customers-details.component";

const routes: Routes = [
  { path: "add", component: CustomersComponent },
  { path: "details", component: CustomersDetailsComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CustomersRoutingModule {}
