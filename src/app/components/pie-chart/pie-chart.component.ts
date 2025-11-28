import { Component, AfterViewInit } from '@angular/core';
import { Chart } from 'chart.js';

@Component({
  selector: 'app-pie-chart',
  templateUrl: './pie-chart.component.html',
  standalone: false,
})
export class PieChartComponent implements AfterViewInit {

  ngAfterViewInit() {

    const interval = setInterval(() => {
      const canvas = document.getElementById('pieCanvas') as HTMLCanvasElement;

      if (canvas) {
        new Chart(canvas, {
          type: "pie",
          data: {
            labels: ["Red","Green","Yellow","Grey","Blue"],
            datasets: [{
              data: [300, 50, 100, 40, 120]
            }]
          }
        });

        clearInterval(interval);
      }

    }, 100);
  }

}
