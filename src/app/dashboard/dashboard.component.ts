import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatSidenavModule} from '@angular/material/sidenav';
import {FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  imports: [MatButtonModule,CommonModule,MatSidenavModule,FontAwesomeModule,MatButtonModule,FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  title = 'Dashboard_App';
  opened:boolean=true;
  events:string[]=[];
  selectedOption="Region";
  options:string[]=['Unit','Facility','Market','Region','surgical','In-patient'];
}
