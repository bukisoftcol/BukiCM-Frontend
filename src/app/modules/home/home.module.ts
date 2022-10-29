import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { HomeRoutingModule } from "./home-routing.module";
import { HomeComponent } from "./pages/home.component";
import { NgDesingModule } from "src/app/shared/modules/ng-desing.module";
import { SharedModule } from "src/app/shared/shared.module";

@NgModule({
  declarations: [HomeComponent],
  imports: [CommonModule, HomeRoutingModule, NgDesingModule, SharedModule],
})
export class HomeModule {}
