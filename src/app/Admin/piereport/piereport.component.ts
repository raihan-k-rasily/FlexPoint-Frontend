import { Component, ElementRef, Type, ViewChild } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-piereport',
  templateUrl: './piereport.component.html',
  styleUrls: ['./piereport.component.scss']
})
export class PiereportComponent {
  public categorydataarray: any[] = [];
  constructor(private db: DbserviceService) { }
  public chart!: Chart;
  @ViewChild('myChart') myChart!: ElementRef;


  ngAfterViewInit(): void {
    this.db.flexcountbasedoncurrentdate().then((data: any) => {
      this.categorydataarray = data;
      this.createChart();
    });
  }
  createChart() {
    const chartData = {
      labels: this.categorydataarray.map(item => item.FlexShop_Name),
      datasets: [{
        // data: this.categorydataarray.map(item => item.someNumericProperty), 
        // replace with actual numeric property
        data: this.categorydataarray.map(item => item.Makingcount),
        backgroundColor: [
          'rgba(255, 99, 132, 0.7)',
          'rgba(54, 162, 235, 0.7)',
          'rgba(255, 206, 86, 0.7)',
        ],
      }],
    };
    this.chart = new Chart(this.myChart.nativeElement, {
      type: 'pie',
      data: chartData,
      options: { aspectRatio: 2.5 }
    });
  }
}


