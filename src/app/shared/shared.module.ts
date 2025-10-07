import { NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe } from "@angular/common";
import { NavBarComponent } from "./components/nav-bar/nav-bar.component";
import { NgDesingModule } from "./modules/ng-desing.module";
import { FilterPipe } from "../core/pipes/filter.pipe";
import { InputMaskModule } from "@ngneat/input-mask";
import { PhoneMaskDirectiveModule } from "../core/directives/phone-mask.directive";
import { PhonePipe } from "../core/pipes/phone.pipe";
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';


@NgModule({
  declarations: [NavBarComponent, FilterPipe],
  imports: [CommonModule, NgDesingModule, InputMaskModule,PhoneMaskDirectiveModule, NzDatePickerModule],
  exports: [NavBarComponent, FilterPipe, InputMaskModule, PhoneMaskDirectiveModule, NzDatePickerModule],
  providers: [PhonePipe, CurrencyPipe],
})
export class SharedModule {}
