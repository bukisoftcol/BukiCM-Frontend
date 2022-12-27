import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-clavos',
  templateUrl: './clavos.component.html',
  styleUrls: ['./clavos.component.scss']
})
export class ClavosComponent implements OnInit {

  isLoading : boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

}
