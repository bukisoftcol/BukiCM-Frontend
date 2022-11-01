import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { BasisDayRoutingModule } from "./basis-day-routing.module";
import { SharedModule } from "src/app/shared/shared.module";
import { NgDesingModule } from "src/app/shared/modules/ng-desing.module";
import { BasisDayComponent } from "./pages/basis-day.component";

@NgModule({
  declarations: [BasisDayComponent],
  imports: [CommonModule, BasisDayRoutingModule, SharedModule, NgDesingModule],
})
export class BasisDayModule {}
