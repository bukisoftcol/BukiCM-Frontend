import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router, Routes } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.scss']
})
export class NavBarComponent implements OnInit {

  @Output() findClavos = new EventEmitter();
  isVisible : boolean = false;

  constructor(private route : Router) { }

  decodeFromBase64(base64: string): string {
    // Decode the Base64 string to a byte array
    const bytes = atob(base64).split('').map(char => char.charCodeAt(0));
  
    // Convert the byte array to a UTF-8 string
    const decodedString = new TextDecoder().decode(new Uint8Array(bytes));
  
    return decodedString;
  }

  ngOnInit(): void {    
    this.isVisible  = (this.decodeFromBase64(sessionStorage.getItem('idGlobalRol') || '2')) == '1' ? true : false;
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
