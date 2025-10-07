import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ListNewCreditsRoutingModule } from './list-new-credits-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { NgDesingModule } from 'src/app/shared/modules/ng-desing.module';
import { ListNewCreditsComponent } from './pages/list-new-credits.component';


@NgModule({
  declarations: [ListNewCreditsComponent],
  imports: [
    CommonModule,
    ListNewCreditsRoutingModule,
    SharedModule,
    NgDesingModule
  ]
})
export class ListNewCreditsModule { }
