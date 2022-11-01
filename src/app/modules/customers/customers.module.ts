import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomersRoutingModule } from './customers-routing.module';
import { CustomersDetailsComponent } from './pages/customers-details/customers-details.component';
import { NgDesingModule } from 'src/app/shared/modules/ng-desing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { CustomersComponent } from './pages/customers.component';


@NgModule({
  declarations: [
    CustomersDetailsComponent, 
    CustomersComponent
  ],
  imports: [
    CommonModule,
    CustomersRoutingModule,
    NgDesingModule,
    SharedModule
  ]
})
export class CustomersModule { }
