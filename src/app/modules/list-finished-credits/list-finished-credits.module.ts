import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ListFinishedCreditsRoutingModule } from './list-finished-credits-routing.module';
import { ListFinishedCreditsComponent } from './pages/list-finished-credits.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { NgDesingModule } from 'src/app/shared/modules/ng-desing.module';


@NgModule({
  declarations: [ListFinishedCreditsComponent],
  imports: [
    CommonModule,
    ListFinishedCreditsRoutingModule,
    SharedModule,
    NgDesingModule
  ]
})
export class ListFinishedCreditsModule { }
