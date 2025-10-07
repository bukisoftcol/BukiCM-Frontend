import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NzInputModule } from "ng-zorro-antd/input";
import { NzMenuModule } from "ng-zorro-antd/menu";
import { NzLayoutModule } from "ng-zorro-antd/layout";
import { NzButtonModule } from "ng-zorro-antd/button";
import { NzNotificationModule } from "ng-zorro-antd/notification";
import { NzModalModule } from "ng-zorro-antd/modal";
import { NzSpinModule } from "ng-zorro-antd/spin";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HttpClientModule } from "@angular/common/http";
import { NzCheckboxModule } from "ng-zorro-antd/checkbox";
import { NzFormModule } from "ng-zorro-antd/form";
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzAutocompleteModule } from 'ng-zorro-antd/auto-complete';
@NgModule({
  declarations: [],
  imports: [
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    CommonModule,
    NzInputModule,
    NzLayoutModule,
    NzMenuModule,
    NzButtonModule,
    NzNotificationModule,
    NzModalModule,
    NzSpinModule,
    NzCheckboxModule,
    NzFormModule,
    NzBreadCrumbModule,
    NzIconModule,
    NzSelectModule,
    NzDividerModule,
    NzAutocompleteModule
  ],
  exports: [
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    NzInputModule,
    NzLayoutModule,
    NzMenuModule,
    NzButtonModule,
    NzNotificationModule,
    NzModalModule,
    NzSpinModule,
    NzCheckboxModule,
    NzFormModule,
    NzBreadCrumbModule,
    NzIconModule,
    NzSelectModule,
    NzDividerModule,
    NzAutocompleteModule
  ],
})
export class NgDesingModule {}
