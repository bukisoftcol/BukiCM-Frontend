import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ClavosComponent } from './pages/clavos.component';

const routes: Routes = [{ path: "", component: ClavosComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ClavosRoutingModule {}
