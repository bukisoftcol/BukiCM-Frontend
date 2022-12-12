import { Component, OnInit } from "@angular/core";
import { HomeService } from "src/app/core/services/home/home.service";
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { IHome } from "src/app/core/models/home.interface";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { IResponseHTTP } from "src/app/core/models/http.interface";
import { NzModalService } from "ng-zorro-antd/modal";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";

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
  isVisiblePayments: boolean = false;
  isLoading: boolean = true;
  whatsapp: string = "https://wa.me/+573044186996?text=%C2%A1Estoy+interesado!";
  isVisible = false;
  isVisiblePay = false;
  payQuota: string = "";
  idCredit: number = 0;
  filterByName: string = "";
  changeColor: boolean[] = [];
  name: string = "";
  reactiveForm: FormGroup = new FormGroup({});
  dataPayments: IHome.IPayments[] = [];
  idCustomer: number = 0;
  totalResumeCredit: number = 0;
  currentPosition : number = 0;

  constructor(
    private homeService: HomeService,
    private notification: NzNotificationService,
    private modal: NzModalService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.getCredits();
  }

  buildForm(): void {
    this.reactiveForm = this.fb.group({
      name: new FormControl("", [Validators.required]),
      identification: new FormControl("", [Validators.required]),
      neighborhood: new FormControl("", [Validators.required]),
      address: new FormControl("", [Validators.required]),
      carrer: new FormControl("", [Validators.required]),
      phone: new FormControl("", [
        Validators.required,
        Validators.minLength(6),
      ]),
      referenceName: new FormControl("", [Validators.required]),
      referencePhone: new FormControl("", [
        Validators.required,
        Validators.minLength(6),
      ]),
    });

    //this.reactiveForm.valueChanges.subscribe((value) => {});
    this.reactiveForm.get("identification")?.disable();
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
          sessionStorage.setItem("position", this.data.length.toString());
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
    if (id > 0) {
      const filter = this.data.filter((item) => item.idCredit === id);
      this.idCredit = id;
      this.creditDetail = filter[0];
      this.idCustomer = this.creditDetail.idCustomer;
      this.currentPosition = this.creditDetail.position;
      this.setDetailForm();
      this.getPayments();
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
    this.changeColor = [];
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
    } else {
      this.createNotification('warning', 'Atención', 'No haz ingresado un valor válido')
    }
  }

  saveQuotaPay(): void {
    this.homeService
      .setPayQuota(this.idCredit, this.payQuota)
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

  selectCard(position: number, i: number = 0): void {
    this.changeColor = [];
    this.changeColor[i] = !this.changeColor[i];
    sessionStorage.setItem("position", position.toString());
  }

  showLiquidConfirm(): void {
    this.modal.confirm({
      nzTitle: "¿Deseas liquidar este crédito?",
      nzContent: "",
      nzOkText: "Si",
      nzOnOk: () => this.liquid(),
    });
  }

  liquid(): void {
    this.homeService
      .liquidCredit(this.idCredit, this.currentPosition)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.createNotification(
            "success",
            "Exito",
            response.message || "Usuario actualizado correctamente"
          );
          this.isVisibleMain = !this.isVisibleMain;
          this.isVisibleDetail = !this.isVisibleDetail;
          this.getCredits();
        } else if (response.result === null) {
          this.createNotification("warning", "Algo salió mal", response.error);
        }
        this.isLoading = false;
      });
  }

  setDetailForm(): void {
    this.reactiveForm.patchValue({
      name: this.creditDetail.name,
      identification: this.creditDetail.identification,
      neighborhood: this.creditDetail.neighborhood,
      address: this.creditDetail.address,
      carrer: this.creditDetail.carrer,
      phone: this.creditDetail.phone,
      referenceName: this.creditDetail.reference,
      referencePhone: this.creditDetail.phoneReference,
    });
  }

  showUpdateConfirm(): void {
    if (this.reactiveForm.valid) {
      this.modal.confirm({
        nzTitle: "¿Deseas actualizar esta información?",
        nzContent: "",
        nzOkText: "Si",
        nzOnOk: () => this.updateDetailsCustomer(),
      });
    } else {
      this.createNotification(
        "error",
        "Atención",
        "Uno ó más campos están vacios"
      );
    }
  }

  updateDetailsCustomer(): void {
    this.homeService
      .getPayments(this.idCustomer)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.createNotification(
            "success",
            "Exito",
            "Cambios almacenados correctamente."
          );
        } else if (response.result === null) {
          this.createNotification(
            "error",
            "Algo salió mal",
            "Verifica tu conexión a internet e intentalo nuevamente."
          );
        }
      });
  }

  backDetail(): void {
    this.isVisiblePayments = !this.isVisiblePayments;
    this.isVisibleDetail = true;
  }

  seePayments(): void {
    if (this.dataPayments.length > 0) {
      this.isVisiblePayments = !this.isVisiblePayments;
      this.isVisibleMain = false;
      this.isVisibleDetail = false;
    } else {
      this.createNotification(
        "warning",
        "Lo sentimos",
        "La información no esta disponible en este momento."
      );
    }
  }

  getPayments(): void {
    this.homeService
      .getPayments(this.idCredit)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.dataPayments = response.result;
          for (const iterator of this.dataPayments) {
            this.totalResumeCredit += parseInt(iterator.total, 10);
          }
        } else if (response.result === null) {
          this.createNotification(
            "error",
            "Algo salió mal",
            "Verifica tu conexión a internet e intentalo nuevamente."
          );
        }
      });
  }
}
