import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NavBarComponent } from "./components/nav-bar/nav-bar.component";
import { NgDesingModule } from "./modules/ng-desing.module";
import { FilterPipe } from "../core/pipes/filter.pipe";

@NgModule({
  declarations: [NavBarComponent, FilterPipe],
  imports: [CommonModule, NgDesingModule],
  exports: [NavBarComponent, FilterPipe],
})
export class SharedModule {}
