import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListFinishedCreditsComponent } from './pages/list-finished-credits.component';

const routes: Routes = [{
  path:'',
  component: ListFinishedCreditsComponent
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ListFinishedCreditsRoutingModule { }
