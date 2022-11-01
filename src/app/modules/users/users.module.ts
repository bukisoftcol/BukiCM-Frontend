import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { UsersRoutingModule } from "./users-routing.module";
import { UsersComponent } from "./pages/users.component";
import { SharedModule } from "src/app/shared/shared.module";
import { NgDesingModule } from "src/app/shared/modules/ng-desing.module";

@NgModule({
  declarations: [UsersComponent],
  imports: [CommonModule, UsersRoutingModule, SharedModule, NgDesingModule],
})
export class UsersModule {}
