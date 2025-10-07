import { Component, OnInit } from "@angular/core";
import { NzNotificationService } from "ng-zorro-antd/notification";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
})
export class AppComponent implements OnInit {
  title = "bukicm";

  constructor(private notification: NzNotificationService) {}

  ngOnInit(): void {
    console.log('APP');
    
    // Suscribirse al evento 'online' del objeto window para detectar cuando se recupera la conexión a Internet
    window.addEventListener("online", this.updateOnlineStatus.bind(this));

    // Suscribirse al evento 'offline' del objeto window para detectar cuando se pierde la conexión a Internet
    window.addEventListener("offline", this.updateOnlineStatus.bind(this));

    // Actualizar el estado inicial de la conexión a Internet
    this.updateOnlineStatus();
  }

  updateOnlineStatus(): void {
    // Actualizar el valor de la variable 'isOnline' en función del estado actual de la conexión a Internet

    if (navigator.onLine) {
      const getRed = sessionStorage.getItem("red") || null;
      console.log(getRed);
      
      if(getRed != null){
          this.notification.create("success", "Atencion", "Conectado internet");
          sessionStorage.removeItem("red");
      }      
    } else {
      this.notification.create("error", "Atencion", "Sin conexion a internet");
      sessionStorage.setItem("red","off");
    }
  }
}
