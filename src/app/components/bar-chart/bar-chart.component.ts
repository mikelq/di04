import { Component, Input, OnInit, AfterViewInit } from '@angular/core';
import { Chart, ChartType } from 'chart.js';
import { NewsService } from 'src/app/services/news';

@Component({
  selector: 'app-bar-chart',
  templateUrl: './bar-chart.component.html',
  styleUrls: ['./bar-chart.component.scss'],
  standalone: false,
})
export class BarChartComponent implements OnInit, AfterViewInit {

  // Parámetros recibidos desde el home.page.ts
  @Input() backgroundColorCategorias: string[] = [];
  @Input() borderColorCategorias: string[] = [];
  @Input() categorias: string[] = [];

  public apiData: { categoria: string; totalResults: number }[] = [];
  public chart!: Chart;

  constructor(private newsService: NewsService) {}

  ngOnInit() {
    // Pedimos los datos desde el inicio
    this.categorias.forEach(cat => this.newsService.cargarCategoria(cat));

    this.newsService.apiData$.subscribe(data => {

      this.apiData.push(data);
      this.actualizarChart();
    });
  }

  ngAfterViewInit(): void {
    const interval = setInterval(() => {
      const canvas = document.getElementById('barCanvas') as HTMLCanvasElement;

      if (canvas) {
        this.initChart(canvas);
        clearInterval(interval);
      }

    }, 100);
  }

  // Inicializa el gráfico una vez que el canvas exista
  initChart(canvas: HTMLCanvasElement) {
    this.chart = new Chart(canvas, {
      type: 'bar' as ChartType,
      data: {
        labels: [],
        datasets: []
      }
    });
  }

  actualizarChart() {
    //si no existe this.chart, salir de la función
    if (!this.chart) return;

    const datasetsByCompany: {
      [key: string]: {
        label: string;
        data: number[];
        backgroundColor: string[];
        borderColor: string[];
        borderWidth: number;
      }
    } = {};

    this.apiData.forEach((row, index) => {
      const categoria = row.categoria;
      const totalResults = row.totalResults;

      if (!datasetsByCompany[categoria]) {
        datasetsByCompany[categoria] = {
          label: 'Valores de ' + categoria,
          data: [],
          backgroundColor: [],
          borderColor: [],
          borderWidth: 1
        };
      }

      datasetsByCompany[categoria].data.push(totalResults);
      datasetsByCompany[categoria].backgroundColor.push(this.backgroundColorCategorias[index]);
      datasetsByCompany[categoria].borderColor.push(this.borderColorCategorias[index]);
    });

    this.chart.data.labels = this.apiData.map(r => r.categoria);
    this.chart.data.datasets = Object.values(datasetsByCompany);

    this.chart.update();
  }

}
