import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { BasisDayComponent } from "./pages/basis-day.component";

const routes: Routes = [
  {
    path: "",
    component: BasisDayComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BasisDayRoutingModule {}
