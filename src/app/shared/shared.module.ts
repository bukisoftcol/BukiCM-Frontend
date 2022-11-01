import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NavBarComponent } from "./components/nav-bar/nav-bar.component";
import { NgDesingModule } from "./modules/ng-desing.module";

@NgModule({
  declarations: [NavBarComponent],
  imports: [CommonModule, NgDesingModule],
  exports: [NavBarComponent],
})
export class SharedModule {}
