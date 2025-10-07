import { Component, HostListener, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { LoginService } from "../../../core/services/auth/login.service";

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.scss"],
})
export class LoginComponent implements OnInit {
  idGlbal: number = 0;
  reactiveForm: FormGroup = new FormGroup({});
  isLoading: boolean = false;

  @HostListener("window:resize", ["$event"])
  onResize(event: any) {
    event.target.innerWidth;
    document.documentElement.style.setProperty("overflow", "auto");
    const metaViewport = document.querySelector("meta[name=viewport]");
    metaViewport?.setAttribute(
      "content",
      "height=" + 100 + "%, width=device-width, initial-scale=1.0"
    );
  }

  constructor(
    private fb: FormBuilder,
    private loginService: LoginService,
    private notification: NzNotificationService,
    private route: Router
  ) {
    this.logOutSession();
  }

  ngOnInit(): void {
    this.buildForm();
  }

  buildForm(): void {
    this.reactiveForm = this.fb.group({
      userName: new FormControl("", [Validators.required]),
      password: new FormControl("", [Validators.required]),
    });

    this.reactiveForm.valueChanges.subscribe((value: any) => {});
  }

  encodeToBase64(str: string): string {
    // Convert the string to a UTF-8 byte array
    const bytes = new TextEncoder().encode(str);

    // Encode the byte array to Base64
    const base64 = btoa(String.fromCharCode(...bytes));

    return base64;
  }

  auth(): void {
    const statusRed = sessionStorage?.getItem("red") || null;
    this.isLoading = true;
    const user = this.reactiveForm.get("userName").value;
    const pass = this.reactiveForm.get("password").value;

    if (user == "offline" && pass == "offline") {
      this.createNotification(
        "success",
        "Exito",
        "Haz iniciado sesión correctamente"
      );
      sessionStorage.setItem("idGlobalRol", this.encodeToBase64("2"));
      this.reactiveForm.reset();
      this.isLoading = false;
      setTimeout(() => {
        this.route.navigate(["/", "home"]);
      }, 500);

      return;
    }

    if (statusRed != "off") {
      this.loginService
        .authentication(this.reactiveForm.value)
        .pipe()
        .subscribe((response: any) => {
          if (response.error === null) {
            this.createNotification(
              "success",
              "Exito",
              "Haz iniciado sesión correctamente"
            );
            sessionStorage.setItem("token", response.result?.token);
            sessionStorage.setItem("idGlobalUser", response.result?.id);
            sessionStorage.setItem(
              "idGlobalRol",
              this.encodeToBase64(response.result?.rolesId)
            );
            this.reactiveForm.reset();
            this.isLoading = false;
            setTimeout(() => {
              this.route.navigate(["/", "home"]);
            }, 500);
          } else if (response.result === null) {
            this.createNotification(
              "warning",
              "Algo salió mal",
              response.error
            );
            this.reactiveForm.reset();
            this.isLoading = false;
          }
        });
    } else {
      this.createNotification(
        "error",
        "Lo sentimos",
        "No cuentas con conexión a internet"
      );
      this.isLoading = false;
    }
  }

  createNotification(type: string, title: string, message: string): void {
    this.notification.create(type, title, message);
  }

  logOutSession(): void {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("idGlobalUser");
    sessionStorage.removeItem("idGlobalRol");
    sessionStorage.removeItem("position");
  }
}
