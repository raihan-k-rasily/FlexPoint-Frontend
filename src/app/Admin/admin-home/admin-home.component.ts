import { Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Chart } from 'chart.js';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-admin-home',
  templateUrl: './admin-home.component.html',
  styleUrls: ['./admin-home.component.scss']
})
export class AdminHomeComponent {
  public categorydataarray: any[] = [];
  constructor(private db: DbserviceService) { }
  public chart!: Chart;
  @ViewChild('myChart') myChart!: ElementRef;
  @ViewChild('myChart1') myChart1!: ElementRef;


  ngAfterViewInit(): void {
    this.db.flexcountbasedoncurrentdate().then((data: any) => {
      this.categorydataarray = data;
      this.createChart();
      this.createChart1();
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
  createChart1() {
    const chartData1 = {
      labels: this.categorydataarray.map(item => item.FlexShop_Name),
      datasets: [{
        label: 'Making Count',
        data: this.categorydataarray.map(item => item.Makingcount),
        backgroundColor: [
          'rgba(255, 99, 132, 0.7)',
          'rgba(54, 162, 235, 0.7)',
          'rgba(255, 206, 86, 0.7)',
          // Add more colors if you have more bars
        ],
      }],
    };
  
    this.chart = new Chart(this.myChart1.nativeElement, {
      type: 'bar', // Changed from 'pie' to 'bar'
      data: chartData1,
      options: {
        aspectRatio: 2,
        responsive: true,
        scales: {
          x: {
            beginAtZero: true
          },
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }
}  