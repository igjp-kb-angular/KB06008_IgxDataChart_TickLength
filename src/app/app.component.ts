import { Component, OnInit } from '@angular/core';

import { DATA } from './sampleData';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'kb6008-app1';

  public data1: any[];

  constructor() {}

  ngOnInit(): void {
    this.data1 = DATA;
  }
}
