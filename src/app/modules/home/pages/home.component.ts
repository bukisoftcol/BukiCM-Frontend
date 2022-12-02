import { Component, OnInit } from "@angular/core";
import { HomeService } from "src/app/core/services/home/home.service";
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { IHome } from "src/app/core/models/home.interface";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { IResponseHTTP } from "src/app/core/models/http.interface";

@UntilDestroy()
@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent implements OnInit {
  data: IHome.Result[] = [];
  creditDetail: any = {};
  isVisibleMain: boolean = false;
  isVisibleDetail: boolean = false;
  isLoading: boolean = true;
  whatsapp: string = "https://wa.me/+573044186996?text=%C2%A1Estoy+interesado!";
  isVisible = false;
  isVisiblePay = false;
  payQuota: string = "";
  idCredit: number = 0;
  filterByName: string = "";

  constructor(
    private homeService: HomeService,
    private notification: NzNotificationService
  ) {}

  ngOnInit(): void {
    this.getCredits();
  }

  getCredits(): void {
    this.homeService
      .getCredits()
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.data = response.result;
          this.isVisibleMain = true;
          this.isLoading = false;
        } else if (!response) {
          this.createNotification(
            "error",
            "Algo salió mal",
            "Verifica tu conexión a internet e intentalo nuevamente."
          );
        }
      });
  }

  details(id: number): void {
    console.log(id);
    console.log(this.data);
    if (id > 0) {
      const filter = this.data.filter((item) => item.idCredit === id);
      console.log(filter);
      
      this.creditDetail = filter[0];
    }

    const isEmpty = Object.keys(this.creditDetail).length === 0;
    if (!isEmpty) {
      this.isVisibleMain = !this.isVisibleMain;
      this.isVisibleDetail = !this.isVisibleDetail;
    } else {
      this.createNotification(
        "warning",
        "Lo sentimos",
        "No fue posible cargar los detalles del credito"
      );
    }
  }

  createNotification(type: string, title: string, message: string): void {
    this.notification.create(type, title, message);
  }

  showModal(): void {
    this.isVisible = true;
  }

  handleOk(): void {
    this.isVisible = false;
    if (this.payQuota.toString().length > 0) {
      this.saveQuotaPay();
      this.isVisiblePay = false;
      this.payQuota = "";
    }
  }

  saveQuotaPay(): void {
    const data = {
      idCredit: this.creditDetail.uuid,
      total: this.payQuota,
    };

    this.homeService
      .setPayQuota(data)
      .pipe(untilDestroyed(this))
      .subscribe((response: IHome.IHomeResponse) => {
        if (response.error === null) {
          this.createNotification(
            "success",
            "Exito",
            "Abono realizado correctamente"
          );
        } else if (!response) {
          this.createNotification(
            "error",
            "Algo salió mal",
            "Verifica tu conexión a internet e intentalo nuevamente."
          );
        }
      });
  }

  handleCancel(): void {
    this.payQuota = "";
    this.isVisible = false;
    this.isVisiblePay = false;
  }

  pay(): void {
    this.isVisiblePay = true;
  }
}
