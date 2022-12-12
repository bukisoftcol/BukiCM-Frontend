import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListNewCreditsComponent } from './pages/list-new-credits.component';

const routes: Routes = [{
  path:'',
  component: ListNewCreditsComponent
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ListNewCreditsRoutingModule { }
