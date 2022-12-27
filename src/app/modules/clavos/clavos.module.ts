import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClavosRoutingModule } from './clavos-routing.module';
import { NgDesingModule } from 'src/app/shared/modules/ng-desing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { ClavosComponent } from './pages/clavos.component';


@NgModule({
  declarations: [ClavosComponent],
  imports: [
    CommonModule,
    ClavosRoutingModule,
    NgDesingModule,
    SharedModule
  ]
})
export class ClavosModule { }
