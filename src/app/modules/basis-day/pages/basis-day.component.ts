import { Component, OnInit } from "@angular/core";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { IBasisDay } from "src/app/core/models/basis-day.interface";
import { IResponseHTTP } from "src/app/core/models/http.interface";
import { BasisDayService } from "src/app/core/services/basis-day/basis-day.service";
import { createMask } from "@ngneat/input-mask";

@Component({
  selector: "app-basis-day",
  templateUrl: "./basis-day.component.html",
  styleUrls: ["./basis-day.component.scss"],
})
export class BasisDayComponent implements OnInit {
  isVisibleRegisters: boolean = false;
  value: string = "";
  isLoading: boolean = false;
  registers: IBasisDay[] = [];
  total: number = 0;
  isNoData: boolean = false;
  currencyInputMask = createMask({
    alias: "numeric",
    groupSeparator: ".",
    digits: 0,
    digitsOptional: false,
    prefix: "$ ",
    placeholder: "",
    parser: (value: string) => {
      const values = value?.split(" ");
      return parseInt(values[1]?.split(".").join(""), 10);
    },
  });
  isVisible : boolean = false;

  constructor(
    private modal: NzModalService,
    private basisDayService: BasisDayService,
    private notification: NzNotificationService
  ) {}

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

  goBack(): void {
    this.isVisibleRegisters = !this.isVisibleRegisters;
  }

  showSaveConfirm(): void {
    this.modal.confirm({
      nzTitle: "<i>¿Deseas guardar estos cambios?</i>",
      nzContent: `<p> Cantidad: $${this.value}</p>`,
      nzOkText: "Si",
      nzOnOk: () => this.save(),
    });
  }

  save(): void {
    this.isLoading = true;
    this.basisDayService
      .save(this.value)
      .pipe()
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.createNotification(
            "success",
            "Exito",
            response.message || "Cambios almacenados correctamente"
          );
        } else if (response.result === null) {
          this.createNotification("warning", "Algo salió mal", response.error);
        }
        this.value = "";
        this.isLoading = false;
      });
  }

  getAll(): void {
    this.total = 0;
    this.isLoading = true;
    this.basisDayService
      .getAll()
      .pipe()
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.filterListRegister(response?.result);
          this.generateTotal();
          this.isVisibleRegisters = !this.isVisibleRegisters;
        } else if (response.result === null) {
          this.createNotification("warning", "Algo salió mal", response.error);
        }
        this.isLoading = false;
      });
  }

  filterListRegister(list: IBasisDay[]): void {
    const userId = sessionStorage.getItem("idGlobalUser") || "0";
    this.registers = list.filter((item) => item.userId == parseInt(userId, 10));
    this.isNoData = this.registers.length === 0 ? true : false;
  }

  generateTotal(): void {
    for (const iterator of this.registers) {
      this.total = this.total + parseInt(iterator.totalMoney, 10);
    }
  }

  createNotification(type: string, title: string, message: string): void {
    this.notification.create(type, title, message);
  }

  showDeleteConfirm(id: number): void {
    this.modal.confirm({
      nzTitle: "<i>¿Deseas eliminar este registro?</i>",
      nzContent: `<p> Recuerda que no podrás recuperar esta información</p>`,
      nzOkText: "Si",
      nzOnOk: () => this.delete(id),
    });
  }

  delete(id: number): void {
    this.isLoading = true;
    this.basisDayService
      .delete(id)
      .pipe()
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.isVisibleRegisters = !this.isVisibleRegisters;
          this.createNotification(
            "success",
            "Exito",            
            "Registro eliminado correctamente"
          );
        } else if (response.result === null) {
          this.createNotification("warning", "Algo salió mal", response.error);
        }
        this.value = "";
        this.isLoading = false;
      });
  }

  resetExpenseValue(): void {
    this.value = "";
  }

  checkPressedKey(event: any): void {
    if (event.key === "Backspace") {
      this.value = "";
    }
  }
}
