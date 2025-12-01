import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import  {SalesComponent} from './sales/sales.component';
import { QuatationComponent } from './quatation/quatation.component';
import { PurchaseComponent } from './purchase/purchase.component';  
import { InventoryComponent } from './inventory/inventory.component';


export const routes: Routes = [
    { path: '', component: DashboardComponent },
    { path: 'sales', component: SalesComponent },
    { path: 'quatation', component: QuatationComponent },
    { path: 'purchase', component: PurchaseComponent },
    { path: 'inventory', component: InventoryComponent }
      
];
