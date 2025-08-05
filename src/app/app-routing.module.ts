import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductComponent } from './product/product.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { TableComponent } from './shared/table/table.component';
import { authGuard } from './auth.guard';


const routes: Routes = [
  {
  path:'product',component:ProductComponent,loadChildren:()=>import('./product/product.module').then(x=>x.ProductModule),canActivate:[authGuard]
},
{
  path:'login',component:LoginComponent
},
{
  path:'signup',component:SignupComponent
},
{
  path:'home',component:TableComponent
}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
