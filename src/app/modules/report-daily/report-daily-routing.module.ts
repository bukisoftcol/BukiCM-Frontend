import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReportDailyComponent } from './pages/report-daily.component';

const routes: Routes = [{
  path:'',
  component:ReportDailyComponent
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportDailyRoutingModule { }
