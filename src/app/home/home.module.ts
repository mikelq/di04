import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { HttpClientModule } from '@angular/common/http';

import { HomePageRoutingModule } from './home-routing.module';
import { HomePage } from './home.page';

import { BarChartComponent } from '../components/bar-chart/bar-chart.component';
import { LineChartComponent} from '../components/line-chart/line-chart.component';
import { PieChartComponent } from '../components/pie-chart/pie-chart.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HomePageRoutingModule
  ],
  declarations: [HomePage,
    BarChartComponent,
    LineChartComponent,
    PieChartComponent
  ]
})
export class HomePageModule {}
