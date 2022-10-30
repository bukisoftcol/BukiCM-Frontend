import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReportDailyRoutingModule } from './report-daily-routing.module';
import { ReportDailyComponent } from './pages/report-daily.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { NgDesingModule } from 'src/app/shared/modules/ng-desing.module';


@NgModule({
  declarations: [ReportDailyComponent],
  imports: [
    CommonModule,
    ReportDailyRoutingModule,
    SharedModule,
    NgDesingModule
  ]
})
export class ReportDailyModule { }
