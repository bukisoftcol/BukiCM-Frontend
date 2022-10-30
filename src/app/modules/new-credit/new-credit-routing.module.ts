import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NewCreditComponent } from './pages/new-credit.component';

const routes: Routes = [{
  path:'',
  component: NewCreditComponent
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NewCreditRoutingModule { }
