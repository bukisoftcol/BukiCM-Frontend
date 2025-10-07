import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { createMask } from "@ngneat/input-mask";
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { ICustomers } from "src/app/core/models/customers.interface";
import { IResponseHTTP } from "src/app/core/models/http.interface";
import { PhonePipe } from "src/app/core/pipes/phone.pipe";
import { NewCreditService } from "src/app/core/services/new-credit/new-credit.service";

@UntilDestroy()
@Component({
  selector: "app-new-credit",
  templateUrl: "./new-credit.component.html",
  styleUrls: ["./new-credit.component.scss"],
})
export class NewCreditComponent implements OnInit, OnDestroy {
  @Input() creditDetail!: any;
  @Output() closeUpdate = new EventEmitter<boolean>();

  reactiveForm: FormGroup = new FormGroup({});
  statusUpdate: boolean = false;
  isLoading: boolean = false;
  customersList: ICustomers[] = [];
  listSearch: any[] = [];
  idCustomer: number = 0;
  filteredOptions: string[] = [];
  position!: number;
  currentPosition: number = 0;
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

  constructor(
    private fb: FormBuilder,
    private modal: NzModalService,
    private newCreditService: NewCreditService,
    private notification: NzNotificationService,
    private route: Router,
    private phonePipe: PhonePipe
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.getAllCustomers();
    this.filteredOptions = this.listSearch;
    this.position = parseInt(sessionStorage.getItem("position") || "0", 10);
    this.currentPosition = this.position + 1;
    this.reactiveForm.get("position")?.setValue(this.position + 1);
    this.reactiveForm.get("position")?.disable();

    if (this.creditDetail != undefined) {
      this.loadDataUpdate();
    }
  }

  loadDataUpdate(): void {
    this.statusUpdate = true;
    this.reactiveForm.patchValue({
      position: this.creditDetail.position,
      name: this.creditDetail.name,
      lastName: this.creditDetail.lastName,
      identification: this.creditDetail.identification,
      neighborhood: this.creditDetail.neighborhood,
      address: this.creditDetail.address,
      career: this.creditDetail.carrer,
      phone: this.creditDetail.phone,
      referenceName: this.creditDetail.reference,
      referencePhone: this.creditDetail.phoneReference,
      totalCredit: this.creditDetail.totalCredit,
      quotaValue: this.creditDetail.quotaValue,
      interests: this.creditDetail.interests,
      capitalValue: this.creditDetail.capital,
      typePayment: this.creditDetail.payment.toString(),
      quotaNumbers: this.creditDetail.quotaNumbers,
      creditInsurance: this.creditDetail.creditInsurance,
    });
  }

  ngOnDestroy(): void {
    sessionStorage.removeItem("position");
  }

  buildForm(): void {
    this.reactiveForm = this.fb.group({
      searchCustomer: new FormControl(""),
      position: new FormControl("", [Validators.required]),
      name: new FormControl("", [Validators.required]),
      lastName: new FormControl("", [Validators.required]),
      identification: new FormControl("", [
        Validators.required,
        Validators.minLength(2),
      ]),
      neighborhood: new FormControl("", [Validators.required]),
      address: new FormControl("", [Validators.required]),
      career: new FormControl("", [Validators.required]),
      phone: new FormControl("", [
        Validators.required,
        Validators.minLength(2),
      ]),
      referenceName: new FormControl("", [Validators.required]),
      referencePhone: new FormControl("", [
        Validators.required,
        Validators.minLength(2),
      ]),
      totalCredit: new FormControl("", [Validators.required, Validators.minLength(2)]),
      quotaValue: new FormControl("", [Validators.required, Validators.minLength(2)]),
      interests: new FormControl("", [Validators.required, Validators.minLength(2)]),
      capitalValue: new FormControl("", [Validators.required, Validators.minLength(2)]),
      typePayment: new FormControl("", [Validators.required]),
      quotaNumbers: new FormControl("", [Validators.required]),
      creditInsurance: new FormControl("", [Validators.required, Validators.minLength(2)]),
    });

    this.reactiveForm.valueChanges
      .pipe(untilDestroyed(this))
      .subscribe((value) => {
        if (value.capitalValue > 0 && value.interests > 0) {
          const total = value.interests + value.capitalValue;
          //this.reactiveForm.get("totalCredit")?.setValue(total);
        }
      });

    this.reactiveForm
      .get("searchCustomer")
      ?.valueChanges.pipe(untilDestroyed(this))
      .subscribe((value) => {
        this.idCustomer =
          this.customersList.filter(
            (x) => x?.name + " " + x?.lastName === value
          )[0]?.id || 0;

        if (this.idCustomer > 0) {
          this.getCreditByCustomer();
        }

        if (value == "") {
          this.clearForm();
        }
      });

    this.quotasNumber();
  }

  getCreditByCustomer(): void {
    this.isLoading = true;
    this.newCreditService
      .getCreditByCustomer(this.idCustomer)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response?.error === null) {
          this.createNotification(
            "warning",
            "Lo sentimos",
            "El cliente ya tiene un crédito activo"
          );
          this.reactiveForm.get("searchCustomer")?.setValue("");
        } else if (response?.error) {
          this.getCustomerById();
        }
        this.reactiveForm.get("identification")?.enable();
        this.isLoading = false;
      });
  }

  showSaveConfirm(): void {
    this.modal.confirm({
      nzTitle: "<i>¿Realmente deseas crear este crédito?</i>",
      nzContent: ``,
      nzOkText: "Si",
      nzOnOk: () => this.save(),
    });
  }

  save(): void {
    this.isLoading = true;
    if (this.idCustomer > 0) {
      this.updateCustomer();
    } else {
      this.saveCustomer();
    }
  }

  showUpdateConfirm(): void {
    this.modal.confirm({
      nzTitle: "<i>¿Realmente deseas actualizar este crédito?</i>",
      nzContent: ``,
      nzOkText: "Si",
      nzOnOk: () => this.update(),
    });
  }

  update(): void {
    this.updateCustomer();
  }

  saveCredit(): void {
    this.newCreditService
      .save(this.idCustomer, this.reactiveForm.value, this.currentPosition)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.createNotification(
            "success",
            "Exito",
            response.message || "Cambios almacenados correctamente"
          );
          this.route.navigate(["/", "home"]);
        } else if (response.result === null) {
          this.createNotification(
            "warning",
            "Lo sentimos",
            response?.message || "Este cliente ya posee un crédito activo"
          );
        }
        this.getAllCustomers();
        this.reactiveForm.get("searchCustomer")?.setValue("");
      });
  }

  updateCredit(): void {
    this.isLoading = true;
    this.statusUpdate = false;
    this.newCreditService
      .update(
        this.creditDetail.idCustomer,
        this.reactiveForm.value,
        this.creditDetail.position,
        this.creditDetail.idCredit
      )
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.createNotification(
            "success",
            "Exito",
            response.message || "Cambios almacenados correctamente"
          );
          this.closeUpdate.emit(false);
        } else if (response.result === null) {
          this.createNotification(
            "warning",
            "Lo sentimos",
            response?.message || "No fué posible renovar el crédito"
          );
        }
        this.getAllCustomers();
        this.reactiveForm.get("searchCustomer")?.setValue("");
      });
  }

  getCustomerById(): void {
    this.isLoading = true;
    this.newCreditService
      .getCustomerById(this.idCustomer)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.setFormCustomer(response.result);
        } else if (response.result === null) {
          this.createNotification("warning", "Lo sentimos", response.error);
        }
        this.reactiveForm.get("identification")?.enable();
        this.isLoading = false;
      });
  }

  setCustomerData(customer: any): void {
    this.reactiveForm.get("name")?.setValue(customer.name);
    this.reactiveForm.get("lastName")?.setValue(customer.lastName);
    this.reactiveForm.get("identification")?.setValue(customer.identification);
    this.reactiveForm.get("neighborhood")?.setValue(customer.neighborhood);
    this.reactiveForm.get("address")?.setValue(customer.address);
    this.reactiveForm.get("career")?.setValue(customer.career);
    this.reactiveForm.get("phone")?.setValue(customer.phone);
    this.reactiveForm.get("referenceName")?.setValue(customer.referenceName);
    this.reactiveForm.get("referencePhone")?.setValue(customer.referencePhone);
  }

  createNotification(type: string, title: string, message: string): void {
    this.notification.create(type, title, message);
  }

  sumTotal(): void {
    const capital = parseInt(this.reactiveForm.get("capitalValue")?.value, 10);
    const interests = parseInt(this.reactiveForm.get("interests")?.value, 10);
    this.reactiveForm.get("totalCredit")?.setValue(capital + interests);
  }

  getAllCustomers(): void {
    this.filteredOptions = [];
    this.customersList = [];
    this.listSearch = [];
    this.isLoading = true;
    this.newCreditService
      .getAllCustomers()
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.customersList = response.result;
          for (const iterator of response.result) {
            const fullName = `${iterator?.name} ${iterator.lastName}`;
            this.listSearch.push(fullName);
          }
        } else if (response.result === null) {
          this.createNotification("warning", "Lo sentimos", response.error);
        }
        this.isLoading = false;
      });
  }

  onChange(value: string): void {
    this.filteredOptions = this.listSearch.filter(
      (option) => option.toLowerCase().indexOf(value.toLowerCase()) !== -1
    );
  }

  setFormCustomer(data: any): void {
    this.reactiveForm.patchValue({
      name: data.name,
      lastName: data.lastName,
      identification: data.identification,
      neighborhood: data.neighborhood,
      address: data.address,
      career: data.career,
      phone: data.phone,
      referenceName: data.referenceName,
      referencePhone: data.referencePhone,
    });
  }

  clearForm(general: boolean = false): void {
    this.reactiveForm.patchValue({
      name: "",
      lastName: "",
      identification: "",
      neighborhood: "",
      address: "",
      career: "",
      phone: "",
      referenceName: "",
      referencePhone: "",
      totalCredit: "",
      quotaValue: "",
      interests: "",
      capitalValue: "",
      typePayment: "",
      quotaNumbers: "",
      creditInsurance: "",
    });

    if (general) {
      this.reactiveForm.get("searchCustomer")?.patchValue("");
    }
  }

  saveCustomer(): void {
    this.newCreditService
      .saveCustomer(this.reactiveForm.value)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.idCustomer = response.result;
          this.saveCredit();
        } else if (response.result === null) {
          this.createNotification(
            "warning",
            "Lo sentimos",
            response?.error || "Este cliente ya posee un crédito activo"
          );
        }
        if (
          response.error !==
          "Existe un cliente con el mismo nombre, por favor coloca un distintivo."
        ) {
          this.reactiveForm.get("searchCustomer")?.setValue("");
        } else {
          this.isLoading = false;
        }
      });
  }

  updateCustomer(): void {
    this.idCustomer = this.statusUpdate
      ? this.creditDetail.idCustomer
      : this.idCustomer;

    this.isLoading = true;
    this.reactiveForm.get("identification")?.enable();
    this.newCreditService
      .updateCustomer(this.idCustomer, this.reactiveForm.value)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          if (this.statusUpdate) {
            this.updateCredit();
          } else {
            this.saveCredit();
          }
        } else if (response.result === null) {
          this.createNotification("warning", "Lo sentimos", response.error);
          this.isLoading = false;
        }
        this.reactiveForm.get("searchCustomer")?.setValue("");
        this.idCustomer = 0;
        this.clearForm();
      });
  }

  getCustomerByIdentification(): void {
    const identification = this.reactiveForm
      ?.get("identification")
      ?.value.toString();

    if (identification) {
      this.newCreditService
        .getCustomerByIdentification(identification)
        .pipe(untilDestroyed(this))
        .subscribe((response: IResponseHTTP) => {
          this.responseGetCustomer(response);
          this.reactiveForm.get("identification")?.enable();
          this.isLoading = false;
        });
    }
  }

  responseGetCustomer(response: any): void {
    if (
      (response.error === null && response.message === "") ||
      response.message === null
    ) {
      this.idCustomer = response.result?.id > 0 ? response.result?.id : 0;
      if (this.idCustomer > 0) {
        this.setFormCustomer(response.result);
        this.reactiveForm.get("identification")?.disable();
      }
    } else if (response.error) {
    } else if (response.result === null) {
      this.createNotification(
        "warning",
        "Lo sentimos",
        response.message || "Presentamos un error en el servicio de clientes"
      );
      if (
        response.message !==
        "Existe un cliente con el mismo nombre, por favor coloca un distintivo."
      ) {
        this.clearForm();
      }
    }
  }

  quotasNumber(): void {
    this.reactiveForm
      .get("totalCredit")
      ?.valueChanges.pipe(untilDestroyed(this))
      .subscribe((value) => {
        const quotas = value / this.reactiveForm.get("quotaValue")?.value;
        this.reactiveForm.get("quotaNumbers")?.setValue(Math.round(quotas));
      });

    this.reactiveForm
      .get("quotaValue")
      ?.valueChanges.pipe(untilDestroyed(this))
      .subscribe((value) => {
        const quotas = this.reactiveForm.get("totalCredit")?.value / value;
        this.reactiveForm.get("quotaNumbers")?.setValue(Math.round(quotas));
      });
  }

  resetCapitalValue(): void {
    this.reactiveForm.get("capitalValue")?.setValue(" ");
  }

  checkPressedKeyCapital(event: any): void {
    if (event.key === "Backspace") {
      this.reactiveForm.get("capitalValue")?.setValue(" ");
    }
  }

  resetInterestsValue(): void {
    this.reactiveForm.get("interests")?.setValue(" ");
  }

  checkPressedKeyInterests(event: any): void {
    if (event.key === "Backspace") {
      this.reactiveForm.get("interests")?.setValue(" ");
    }
  }

  resetQuotaValueValue(): void {
    this.reactiveForm.get("quotaValue")?.setValue(" ");
  }

  checkPressedKeyQuotaValue(event: any): void {
    if (event.key === "Backspace") {
      this.reactiveForm.get("quotaValue")?.setValue(" ");
    }
  }

  resetCreditInsuranceValue(): void {
    this.reactiveForm.get("creditInsurance")?.setValue(" ");
  }

  checkPressedKeyCreditInsurance(event: any): void {
    if (event.key === "Backspace") {
      this.reactiveForm.get("creditInsurance")?.setValue(" ");
    }
  }
}
