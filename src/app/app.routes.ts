import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import  {SalesComponent} from './sales/sales.component';
import { QuatationComponent } from './quatation/quatation.component';
import { PurchaseComponent } from './purchase/purchase.component';  
import { InventoryComponent } from './inventory/inventory.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { authGuard } from './auth/auth.guard';
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '',
   component: AdminLayoutComponent,
   canActivate: [authGuard],
    children: [
      { path: '', component: DashboardComponent },
      { path: 'sales', component: SalesComponent },
      { path: 'quatation', component: QuatationComponent },
      { path: 'purchase', component: PurchaseComponent },
    { path: 'inventory', component: InventoryComponent }
    ]
  }
      
];
