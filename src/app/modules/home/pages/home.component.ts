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
import { PhonePipe } from "src/app/core/pipes/phone.pipe";
import { CurrencyPipe } from "@angular/common";
import { createMask } from "@ngneat/input-mask";
import { ResetColorsTagService } from "src/app/core/services/resetColorsTag/reset-colors-tag.service";
import { format } from "date-fns";
import { DomSanitizer } from "@angular/platform-browser";

@UntilDestroy()
@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent implements OnInit {
  isRenew: boolean = false;
  adress: string = "";
  newPosition: number = 0;
  data: IHome.Result[] = [];
  dataBackUp: IHome.Result[] = [];
  creditDetail: any = {};
  isVisibleMain: boolean = false;
  isVisibleDetail: boolean = false;
  isVisiblePayments: boolean = false;
  isLoading: boolean = true;
  isVisible = false;
  isVisiblePay = false;
  payQuota: string = "";
  payQuotaNoFormat: any;
  idCredit: number = 0;
  filterByName: string = "";
  changeColor: boolean[] = [];
  name: string = "";
  reactiveForm: FormGroup = new FormGroup({});
  dataPayments: IHome.IPayments[] = [];
  idCustomer: number = 0;
  totalResumeCredit: number = 0;
  currentPosition: number = 0;
  totalPayment: number = 0;
  isNoData: boolean = false;
  quotasNumber: number = 0;
  statusForm: boolean = false;
  isClavos: boolean = false;
  currencyInputMask = createMask({
    alias: "numeric",
    groupSeparator: ".",
    digits: 0,
    digitsOptional: false,
    prefix: "$ ",
    placeholder: "0",
    parser: (value: string) => {
      const values = value.split(" ");
      return parseInt(values[1].split(".").join(""), 10);
    },
  });
  balance: number = 0;
  backPhone = "";
  statusRed;

  constructor(
    private homeService: HomeService,
    private notification: NzNotificationService,
    private modal: NzModalService,
    private fb: FormBuilder,
    private phonePipe: PhonePipe,
    private currencyPipe: CurrencyPipe,
    private resetColorsTagService: ResetColorsTagService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.statusRed = sessionStorage?.getItem("red") || null;
    if (this.statusRed == "off") {
      this.createNotification(
        "error",
        "Error de conexión",
        "Haz perdido la conexión a internet."
      );
      return;
    } else {
      this.resetColorsTag();

      setTimeout(() => {
        this.getCredits();
      }, 1800);
    }
  }

  resetColorsTag(): void {
    this.isLoading = true;
    this.resetColorsTagService
      .resetTagColors()
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response?.error === null) {
          this.isLoading = false;
        } else if (!response) {
          this.createNotification(
            "error",
            "Algo salió mal",
            "Verifica tu conexión a internet e intentalo nuevamente."
          );
          this.isLoading = false;
        }
      });
  }

  buildForm(): void {
    this.reactiveForm = this.fb.group({
      name: new FormControl("", [Validators.required]),
      lastName: new FormControl("", [Validators.required]),
      identification: new FormControl("", [Validators.required]),
      neighborhood: new FormControl("", [Validators.required]),
      address: new FormControl("", [Validators.required]),
      career: new FormControl("", [Validators.required]),
      phone: new FormControl("", [
        Validators.required,
        Validators.minLength(6),
      ]),
      referenceName: new FormControl("", [Validators.required]),
      referencePhone: new FormControl("", [
        Validators.required,
        Validators.minLength(6),
      ]),
      newPosition: new FormControl(0, [Validators.required]),
    });

    this.reactiveForm.get("identification")?.disable();
  }

  getSubstractDate(): void {
    for (let i = 0; i < this.data.length; i++) {}
  }

  getCredits(): void {
    this.isLoading = true;
    this.homeService
      .getCredits()
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response?.error === null) {
          this.data = response?.result;
          this.dataBackUp = response?.result;
          this.isVisibleMain = true;
          this.isLoading = false;
          if (this.data?.length === 0) this.isNoData = true;
          sessionStorage.setItem("position", this.data?.length?.toString());
        } else if (!response) {
          this.isLoading = false;
          this.createNotification(
            "error",
            "Algo salió mal",
            "Verifica tu conexión a internet e intentalo nuevamente."
          );
        }
      });
  }

  convertAdressGoogle(): void {
    const reg = /[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/g;
    let convertAdress = this.creditDetail.address.replaceAll(reg, " ");
    convertAdress = convertAdress.trim().split(" ");

    let newArray = [];

    for (let i = 0; i < convertAdress.length; i++) {
      if (convertAdress[i] !== "") newArray.push(convertAdress[i]);
    }

    let resultAdress = newArray.join("+");
    const convertNeigh = this.creditDetail.neighborhood.split(" ").join("+");

    this.adress =
      `${resultAdress}+Barrio+${convertNeigh}+Norte+de+Santander`.toLowerCase();
  }

  details(id: number): void {
    if (id > 0) {
      const filter = this.data.filter((item) => item.idCredit === id);
      this.idCredit = id;
      this.creditDetail = filter[0];
      this.convertAdressGoogle();

      this.reactiveForm
        .get("newPosition")
        ?.setValue(this.creditDetail?.position);
      this.newPosition = this.reactiveForm.get("newPosition")?.value;

      this.idCustomer = this.creditDetail.idCustomer;
      this.currentPosition = this.creditDetail.position;
      this.getPayments();
    }

    const isEmpty = Object.keys(this.creditDetail).length === 0;

    if (!isEmpty) {
      this.isVisibleMain = !this.isVisibleMain;
      this.isVisibleDetail = !this.isVisibleDetail;
      this.setDetailForm();
      if (id === 0) {
        this.getCredits();
      }
    } else {
      this.createNotification(
        "warning",
        "Lo sentimos",
        "No fue posible cargar los detalles del credito"
      );
    }
    this.changeColor = [];
  }

  resumeTotalCredit(): void {
    this.totalResumeCredit = this.creditDetail?.totalCredit - this.totalPayment;
  }

  createNotification(type: string, title: string, message: string): void {
    this.notification.create(type, title, message);
  }

  showModal(): void {
    this.isVisible = true;
  }

  handleOk(flag: boolean = false): void {
    this.isVisible = false;

    if (this.payQuota.toString().length > 0) {
      this.saveQuotaPay();
      this.isVisiblePay = false;
    } else if (!flag) {
      this.createNotification(
        "warning",
        "Atención",
        "No haz ingresado un valor válido"
      );
    }
  }

  saveQuotaPay(): void {
    if (this.totalResumeCredit - parseInt(this.payQuota, 10) >= 0) {
      this.isLoading = true;
      this.isVisibleDetail = false;

      this.homeService
        .setPayQuota(this.idCredit, this.payQuota.toString())
        .pipe(untilDestroyed(this))
        .subscribe((response: IHome.IHomeResponse) => {
          if (response.error === null) {
            this.createNotification(
              "success",
              "Exito",
              "Abono realizado correctamente"
            );
            this.getPayments(true);
          } else if (!response) {
            this.createNotification(
              "error",
              "Algo salió mal",
              "Verifica tu conexión a internet e intentalo nuevamente."
            );
          }
          this.isLoading = false;
          this.isVisibleDetail = true;
        });
    } else {
      this.createNotification(
        "warning",
        "Atención",
        "El monto del abono sobre pasa la deuda actual."
      );
    }
  }

  handleCancel(): void {
    this.payQuota = "";
    this.isVisible = false;
    this.isVisiblePay = false;
  }

  pay(): void {
    this.isVisiblePay = true;
    this.payQuota = this.creditDetail?.quotaValue;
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
    this.isLoading = true;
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
      lastName: this.creditDetail.lastName,
      identification: this.creditDetail.identification,
      neighborhood: this.creditDetail.neighborhood,
      address: this.creditDetail.address,
      career: this.creditDetail.carrer,
      phone: this.phonePipe.transform(this.creditDetail.phone),
      referenceName: this.creditDetail.reference,
      referencePhone: this.phonePipe.transform(
        this.creditDetail.phoneReference
      ),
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
    const getPhone: any = this.reactiveForm.get("phone")?.value;
    const getPhoneReference: any =
      this.reactiveForm.get("referencePhone")?.value;

    if (this.phonePipe.transform(this.creditDetail.phone) === getPhone) {
      this.reactiveForm.patchValue({
        phone: this.creditDetail.phone,
      });
    }

    if (
      this.phonePipe.transform(this.creditDetail.phoneReference) ===
      getPhoneReference
    ) {
      this.reactiveForm.patchValue({
        referencePhone: this.creditDetail.phoneReference,
      });
    }

    this.newPosition = parseInt(
      this.reactiveForm.get("newPosition")?.value,
      10
    );
    this.isLoading = true;
    this.isVisibleDetail = false;
    this.homeService
      .updateDetailsCustomer(
        this.idCustomer,
        this.reactiveForm.value,
        this.idCredit,
        this.newPosition
      )
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.createNotification(
            "success",
            "Exito",
            "Cambios almacenados correctamente."
          );
        } else if (response.error) {
          this.createNotification(
            "error",
            "No fué posible actualizar",
            response.message || "Uno ó más datos estas incompletos"
          );
        } else if (response.result === null) {
          this.createNotification(
            "error",
            "Algo salió mal",
            "Verifica tu conexión a internet e intentalo nuevamente."
          );
        }

        this.isLoading = false;
        this.isVisibleDetail = true;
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
    } else if (this.dataPayments.length === 0) {
      this.createNotification(
        "warning",
        "Lo sentimos",
        "El crédito aún no presenta abonos registrados"
      );
    } else {
      this.createNotification(
        "error",
        "Lo sentimos",
        "La información no esta disponible en este momento."
      );
    }
  }

  getPayments(flag: boolean = false): void {
    const statusRed = sessionStorage?.getItem("red") || null;
    if (statusRed == "off") {
      return;
    }

    if (flag) {
      this.isLoading = true;
      this.isVisibleDetail = false;
    }
    this.homeService
      .getPayments(this.idCredit)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.dataPayments = response.result;
          this.quotasNumber = this.dataPayments.length;
          this.totalPayment = 0;

          for (const iterator of this.dataPayments) {
            this.totalPayment += parseInt(iterator.total, 10);
          }
          this.resumeTotalCredit();
          this.balance = this.creditDetail?.totalCredit - this.totalPayment;
          if (flag) {
            this.whatsAppSend();
          }
        } else if (response.result === null) {
          this.createNotification(
            "error",
            "Algo salió mal",
            "Verifica tu conexión a internet e intentalo nuevamente."
          );
        }
        if (flag) {
          this.isLoading = false;
          this.isVisibleDetail = true;
        }
      });
  }

  whatsAppSendOld(): void {
    this.isLoading = false;
    const number: string = this.creditDetail.phone;
    const payQuota: string =
      this.currencyPipe.transform(
        this.payQuota.toString(),
        "USD",
        "symbol",
        "1.0-0"
      ) || "NULL";
    const balance: string =
      this.currencyPipe.transform(
        this.balance.toString(),
        "USD",
        "symbol",
        "1.0-0"
      ) || "NULL";

    const urlWhatsapp: string = `https://wa.me/+57${number}?text=%C2%A1Hola+buen+día+te+informamos+que+haz+realizado+un+abono+a+tu+crédito+actual+por+un+valor+de+${payQuota}+...+tu+nuevo+saldo+es:${balance}!`;
    //window.location.href = urlWhatsapp;
    window.open(urlWhatsapp, "_blank");
    this.payQuota = "";
    setTimeout(() => window.location.reload(), 200);
  }

  whatsAppSend(): void {
    this.isLoading = false;
    const number: string = this.creditDetail.phone;
    const payQuota: string =
      this.currencyPipe.transform(
        this.payQuota.toString(),
        "USD",
        "symbol",
        "1.0-0"
      ) || "NULL";
    const balance: string =
      this.currencyPipe.transform(
        this.balance.toString(),
        "USD",
        "symbol",
        "1.0-0"
      ) || "NULL";

    const dateToDay = format(new Date(), "dd-MM-yyyy");

    const msg = `⚠️ Estimado(a) ${this.creditDetail?.name}... *Hoy ${dateToDay}  realizaste ABONO a tú crédito por un valor de ${payQuota}*‼️ tú nuevo saldo es: ${balance}!, te informa Créditos la Suerte 💰`;
    const msgDecode = encodeURIComponent(msg);
    const url = this.sanitizer.bypassSecurityTrustUrl(
      `https://api.whatsapp.com/send/?phone=%2B57${this.creditDetail.phone}&text=${msgDecode}&type=phone_number&app_absent=0`
    );

    // Extraer la URL segura del objeto SafeUrl
    const urlSegura = url as any; // Convertir a tipo `any` para acceder a la propiedad
    const urlString = urlSegura.changingThisBreaksApplicationSecurity;
    // Abrir la URL en una nueva pestaña
    window.open(urlString, "_blank");
    this.payQuota = "";
    setTimeout(() => window.location.reload(), 200);
  }

  whatsAppSendNoPay(): void {
    this.isLoading = false;
    const number: string = this.creditDetail.phone;
    const balance: string =
      this.currencyPipe.transform(
        this.balance.toString(),
        "USD",
        "symbol",
        "1.0-0"
      ) || "NULL";

    const dateToDay = format(new Date(), "dd-MM-yyyy");

    const msg = `🚨 ⏰⚠️ Estimado(a) ${this.creditDetail?.name}... *Hoy ${dateToDay} ‼️ NO ‼️ realizaste ABONO a tú crédito*‼️ Ponte al día lo más pronto posible, tú saldo es: ${balance}!, te informa Créditos la Suerte 💰`;
    const msgDecode = encodeURIComponent(msg);
    const url = this.sanitizer.bypassSecurityTrustUrl(
      `https://api.whatsapp.com/send/?phone=%2B57${this.creditDetail.phone}&text=${msgDecode}&type=phone_number&app_absent=0`
    );

    // Extraer la URL segura del objeto SafeUrl
    const urlSegura = url as any; // Convertir a tipo `any` para acceder a la propiedad
    const urlString = urlSegura.changingThisBreaksApplicationSecurity;
    // Abrir la URL en una nueva pestaña
    window.open(urlString, "_blank");
    setTimeout(() => window.location.reload(), 200);
  }

  confirmNoPay(): void {
    this.modal.confirm({
      nzTitle: "¿Deseas realizar esta acción?",
      nzContent: "",
      nzOkText: "Si",
      nzOnOk: () => this.noPay(),
    });
  }

  noPay(): void {
    this.isVisibleMain = false;
    this.isVisibleDetail = false;
    this.isLoading = true;
    this.homeService
      .noPay(this.idCredit)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.createNotification(
            "success",
            "Exito",
            response.message || "Usuario actualizado correctamente"
          );
          this.whatsAppSendNoPay();
          this.getCredits();
        } else if (response.result === null) {
          this.createNotification("warning", "Algo salió mal", response.error);
        }
      });
  }

  findClavos(): void {
    this.data = this.data.filter((clavo) => clavo.isClavo);
    this.isClavos = true;
  }

  clearClavos(): void {
    this.data = this.dataBackUp;
    this.isClavos = false;
  }

  confirmSetClavo(): void {
    this.modal.confirm({
      nzTitle: "¿Deseas convertir esta crédito en clavo?",
      nzContent: "",
      nzOkText: "Si",
      nzOnOk: () => this.setClavo(),
    });
  }

  setClavo(): void {
    this.isVisibleMain = false;
    this.isVisibleDetail = false;
    this.isLoading = true;
    this.homeService
      .setClavo(this.idCredit)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.createNotification(
            "success",
            "Exito",
            response.message || "Usuario actualizado correctamente"
          );

          this.getCredits();
        } else if (response.result === null) {
          this.createNotification("warning", "Algo salió mal", response.error);
        }
      });
  }

  clearPayInput(): void {
    this.payQuota = "";
  }

  renew(): void {
    this.isRenew = !this.isRenew;
  }

  closeRenew(event: boolean): void {
    this.isRenew = event;
    this.isLoading = true;
    window.location.reload();
  }

  wpCall() {
    if (this.creditDetail?.colorNum == "red") {
      const days =
        this.creditDetail?.daysFinish === 1
          ? "su crédito vence HOY"
          : `a su crédito le quedan ${this.creditDetail?.daysFinish} días para vencerse`;

      const msg = `🚨 ⏰⚠️ Estimado(a) ${this.creditDetail?.name}... *Alerta*‼️ *Alerta*‼️ ${days} ⏰⚠️🚨, te informa Créditos la Suerte 💰`;
      const msgDecode = encodeURIComponent(msg);
      const url = this.sanitizer.bypassSecurityTrustUrl(
        `https://api.whatsapp.com/send/?phone=%2B57${this.creditDetail.phone}&text=${msgDecode}&type=phone_number&app_absent=0`
      );

      // Extraer la URL segura del objeto SafeUrl
      const urlSegura = url as any; // Convertir a tipo `any` para acceder a la propiedad
      const urlString = urlSegura.changingThisBreaksApplicationSecurity;
      // Abrir la URL en una nueva pestaña
      window.open(urlString, "_blank");
    }
  }
}
