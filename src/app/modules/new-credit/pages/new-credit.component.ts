import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { IHome } from "src/app/core/models/home.interface";
import { NewCreditService } from "src/app/core/services/new-credit/new-credit.service";

@UntilDestroy()
@Component({
  selector: "app-new-credit",
  templateUrl: "./new-credit.component.html",
  styleUrls: ["./new-credit.component.scss"],
})
export class NewCreditComponent implements OnInit {
  reactiveForm: FormGroup = new FormGroup({});

  constructor(
    private fb: FormBuilder,
    private modal: NzModalService,
    private newCreditService: NewCreditService,
    private notification: NzNotificationService
  ) {}

  ngOnInit(): void {
    this.buildForm();
  }

  buildForm(): void {
    this.reactiveForm = this.fb.group({
      position: new FormControl("", [Validators.required]),
      name: new FormControl("", [Validators.required]),
      lastName: new FormControl("", [Validators.required]),
      identification: new FormControl("", [
        Validators.required,
        Validators.minLength(6),
      ]),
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
      totalCredit: new FormControl("", [Validators.required]),
      quotaValue: new FormControl("", [Validators.required]),
      interests: new FormControl("", [Validators.required]),
      capitalValue: new FormControl("", [Validators.required]),
      typePayment: new FormControl("", [Validators.required]),
      quotaNumbers: new FormControl("", [Validators.required]),
      creditInsurance: new FormControl("", [Validators.required]),
    });

    this.reactiveForm.valueChanges.subscribe((value) => {
      if (value.capitalValue > 0 && value.interests > 0) {
        const total = value.interests + value.capitalValue;
        //this.reactiveForm.get("totalCredit")?.setValue(total);
      }
    });
  }

  question(): void {
    this.modal.info({
      nzTitle: "¿Realmente deseas crear este crédito?",
      nzContent: "",
      nzCentered: true,
      nzOnOk: () => this.save(),
    });
  }

  save(): void {
    this.newCreditService
      .addCredit(this.reactiveForm.value)
      .pipe(untilDestroyed(this))
      .subscribe((response: IHome.IHomeResponse) => {
        if (response.error === null) {
          this.createNotification(
            "success",
            "Exito",
            "Crédito creado correctamente"
          );
          this.reactiveForm.reset();
        } else if (!response) {
          this.createNotification(
            "error",
            "Algo salió mal",
            "Verifica tu conexión a internet e intentalo nuevamente."
          );
        }
      });
  }

  createNotification(type: string, title: string, message: string): void {
    this.notification.create(type, title, message);
  }
}
