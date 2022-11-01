import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ExpensesRoutingModule } from './expenses-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { NgDesingModule } from 'src/app/shared/modules/ng-desing.module';
import { ExpensesComponent } from './pages/expenses.component';


@NgModule({
  declarations: [ExpensesComponent],
  imports: [
    CommonModule,
    ExpensesRoutingModule,
    SharedModule,
    NgDesingModule
  ]
})
export class ExpensesModule { }
