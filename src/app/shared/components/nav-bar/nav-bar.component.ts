import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router, Routes } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.scss']
})
export class NavBarComponent implements OnInit {

  @Output() findClavos = new EventEmitter();

  constructor(private route : Router) { }

  ngOnInit(): void {
  }

  routing(route : string) : void {
    this.route.navigate(["/", route])
  }

  logOutSession(): void {   
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('idGlobalUser');
    sessionStorage.removeItem('idGlobalRol');
    sessionStorage.removeItem('position');
    this.route.navigate(["/", "login"]);
  }

  findClavo() : void { 
    this.findClavos.emit();
  }

}
