import { Component, OnInit } from '@angular/core';
import { Router, Routes } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.scss']
})
export class NavBarComponent implements OnInit {

  constructor(private route : Router) { }

  ngOnInit(): void {
  }

  routing(route : string) : void { 
    this.route.navigate(["/", route])
  }

  logOutSession(): void {   
    sessionStorage.removeItem('token');
    this.route.navigate(["/", "login"]);
  }

}
