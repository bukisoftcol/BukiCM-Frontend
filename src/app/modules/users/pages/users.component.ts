import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { IResponseHTTP, IResult } from "src/app/core/models/http.interface";
import { UsersService } from "src/app/core/services/users/users.service";
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: "app-users",
  templateUrl: "./users.component.html",
  styleUrls: ["./users.component.scss"],
})
export class UsersComponent implements OnInit {
  reactiveForm: FormGroup = new FormGroup({});
  isLoading: boolean = false;
  validationPass: boolean = false;
  btnAction: string = "Guardar";
  idUser: number = 0;

  constructor(
    private fb: FormBuilder,
    private notification: NzNotificationService,
    private userService: UsersService,
    private modal: NzModalService
  ) {}

  ngOnInit(): void {
    this.buildForm();
  }

  buildForm(): void {
    this.reactiveForm = this.fb.group({
      search: new FormControl(""),
      userName: new FormControl("", [
        Validators.required,
        Validators.minLength(3),
      ]),
      name: new FormControl("", [Validators.required, Validators.minLength(3)]),
      lastName: new FormControl("", [
        Validators.required,
        Validators.minLength(3),
      ]),
      identification: new FormControl("", [Validators.required]),
      phone: new FormControl("", [Validators.required]),
      idRol: new FormControl("", [Validators.required]),
      password: new FormControl("", [Validators.required]),
      confirmPassword: new FormControl("", [Validators.required]),
    });

    this.subscriptionsForm();
    this.subscriptionSearch();
  }

  subscriptionsForm(): void {
    this.reactiveForm.valueChanges.pipe(untilDestroyed(this)).subscribe((value: any) => {
      this.validationPass =
        value.password === value.confirmPassword ? true : false;
    });
  }

  subscriptionSearch(): void {
    this.reactiveForm.get("search")?.valueChanges.pipe(untilDestroyed(this)).subscribe((value) => {
      if (value === "") {
        this.clearForm();
        this.idUser = 0;
        this.reactiveForm.get("identification")?.enable();
        this.btnAction = "Guardar";
      }
    });
  }

  capitalize(word: string) {
    return word[0].toUpperCase() + word.slice(1);
  }

  clearForm(): void {
    this.reactiveForm.patchValue({
      userName: "",
      name: "",
      lastName: "",
      identification: "",
      phone: "",
      idRol: "",
      password: "",
      confirmPassword: "",
    });
  }

  getByIdentification(): void {
    this.isLoading = true;
    console.log(this.reactiveForm.get("search")?.value);
    
    this.userService
      .getByIdentification(this.reactiveForm.get("search")?.value)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.createNotification("success", "Exito", "Usuario encontrado");
          this.isLoading = false;
          this.setDataForm(response.result);
          this.btnAction = "Actualizar";
          this.idUser = response.result.id;
          this.reactiveForm.get("identification")?.disable();
        } else if (response.result === null) {
          this.createNotification("warning", "Lo sentimos", response.error);
          this.isLoading = false;
          this.reactiveForm.get("search")?.setValue("");
        }
      });
  }

  setDataForm(user: IResult): void {
    this.reactiveForm.patchValue({
      userName: user?.username,
      name: user?.firstName,
      lastName: user?.lastName,
      identification: user?.identification,
      phone: user?.phone,
      idRol: user?.rolesId.toString(),
      password: "%&@432_ATH",
      confirmPassword: "%&@432_ATH",
    });
  }

  showSaveConfirm(): void {
    this.modal.confirm({
      nzTitle:
        this.idUser === 0
          ? "<i>¿Deseas guardar estos cambios?</i>"
          : "<i>¿Deseas actualizar este usuario?</i>",
      nzContent: "",
      nzOkText: "Si",
      nzOnOk: () => (this.idUser === 0 ? this.save() : this.update()),
    });
  }

  save(): void {
    this.isLoading = true;
    this.userService
      .save(this.reactiveForm.value)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.createNotification(
            "success",
            "Exito",
            response.message || "Usuario registrado correctamente"
          );
        } else if (response.result === null) {
          this.createNotification("warning", "Algo salió mal", response.error);
        }
        this.idUser = 0;
        this.clearForm();
        this.isLoading = false;
      });
  }

  update(): void {
    this.isLoading = true;
    this.reactiveForm.get("identification")?.enable();
    this.userService
      .update(this.idUser, this.reactiveForm.value)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.createNotification(
            "success",
            "Exito",
            response.message || "Usuario actualizado correctamente"
          );
        } else if (response.result === null) {
          this.createNotification("warning", "Algo salió mal", response.error);
        }
        this.reactiveForm.get('search')?.setValue('');
        this.idUser = 0;
        this.clearForm();
        this.isLoading = false;
      });
  }

  showDeleteConfirm(): void {
    this.modal.confirm({
      nzTitle: "¿Deseas eliminar este usuario?",
      nzContent: "",
      nzOkText: "Si",
      nzOkType: "primary",
      nzOkDanger: true,
      nzOnOk: () => this.delete(),
      nzCancelText: "No",
      nzOnCancel: () => console.log("Cancel"),
    });
  }
  delete(): void {
    this.isLoading = true;
    this.userService
      .delete(this.idUser)
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.createNotification(
            "success",
            "Exito",
            response.message || "Haz eliminado este usuario correctamente"
          );
        } else if (response.result === null) {
          this.createNotification("warning", "Algo salió mal", response.error);
        }
        this.reactiveForm.get('search')?.setValue('');
        this.idUser = 0;
        this.clearForm();
        this.isLoading = false;
      });
  }

  createNotification(type: string, title: string, message: string): void {
    this.notification.create(type, title, message);
  }
}
