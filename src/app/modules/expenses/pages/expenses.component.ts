import { Component, OnInit } from "@angular/core";
import { createMask } from "@ngneat/input-mask";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { IExpenses } from "src/app/core/models/expenses.interface";
import { IResponseHTTP } from "src/app/core/models/http.interface";
import { ExpensesService } from "src/app/core/services/expenses/expenses.service";

@Component({
  selector: "app-expenses",
  templateUrl: "./expenses.component.html",
  styleUrls: ["./expenses.component.scss"],
})
export class ExpensesComponent implements OnInit {
  isVisibleRegisters: boolean = false;
  expenseValue: string = "";
  observationValue: string = "";
  isLoading: boolean = false;
  listRegister: IExpenses[] = [];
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
    private expensesService: ExpensesService,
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

  showSaveConfirm(): void {
    this.modal.confirm({
      nzTitle: "<i>¿Deseas guardar estos cambios?</i>",
      nzContent: `<p> Cantidad: $${this.expenseValue}</p>`,
      nzOkText: "Si",
      nzOnOk: () => this.save(),
    });
  }

  goBack(): void {
    this.isVisibleRegisters = !this.isVisibleRegisters;
  }

  save(): void {
    this.isLoading = true;
    this.expensesService
      .save(this.observationValue, this.expenseValue)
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
        this.expenseValue = "";
        this.observationValue = "";
        this.isLoading = false;
      });
  }

  getAll(): void {
    this.total = 0;
    this.isLoading = true;
    this.expensesService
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

  filterListRegister(list: IExpenses[]): void {
    const userId = sessionStorage.getItem("idGlobalUser") || "0";
    this.listRegister = list.filter(
      (item) => item?.userId == parseInt(userId, 10)
    );
    this.isNoData = this.listRegister.length === 0 ? true : false;
  }

  generateTotal(): void {
    for (const iterator of this.listRegister) {
      this.total = this.total + parseInt(iterator.totalExpenses, 10);
    }
  }

  createNotification(type: string, title: string, message: string): void {
    this.notification.create(type, title, message);
  }

  showDeleteConfirm(id: number): void {
    this.modal.confirm({
      nzTitle: "<i>¿Deseas eliminar este registro?</i>",
      nzContent: `<p>Recuerda que no podrás recuperar esta información</p>`,
      nzOkText: "Si",
      nzOnOk: () => this.delete(id),
    });
  }

  delete(id: number): void {
    this.isLoading = true;
    this.expensesService
      .delete(id)
      .pipe()
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.createNotification(
            "success",
            "Exito",
            "Registro eliminado correctamente"
          );
          this.isVisibleRegisters = !this.isVisibleRegisters;
        } else if (response.result === null) {
          this.createNotification("warning", "Algo salió mal", response.error);
        }
        this.expenseValue = "";
        this.observationValue = "";
        this.isLoading = false;
      });
  }

  resetExpenseValue(): void {
    this.expenseValue = "";
  }

  checkPressedKey(event: any): void {
    if (event.key === "Backspace") {
      this.expenseValue = "";
    }
  }
}
