import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { NewCreditRoutingModule } from "./new-credit-routing.module";
import { NewCreditComponent } from "./pages/new-credit.component";
import { SharedModule } from "src/app/shared/shared.module";
import { NgDesingModule } from "src/app/shared/modules/ng-desing.module";

@NgModule({
  declarations: [NewCreditComponent],
  imports: [CommonModule, NewCreditRoutingModule, SharedModule, NgDesingModule],
  exports: [NewCreditComponent],
})
export class NewCreditModule {}
