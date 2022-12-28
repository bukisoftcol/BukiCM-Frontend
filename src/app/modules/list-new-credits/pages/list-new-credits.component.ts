import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { Component, OnInit } from "@angular/core";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { IResponseHTTP } from "src/app/core/models/http.interface";
import { INewCredits } from "src/app/core/models/list-new-credits.interface";
import { ListNewCreditsService } from "src/app/core/services/list-new-credits/list-new-credits.service";

@UntilDestroy()
@Component({
  selector: "app-list-new-credits",
  templateUrl: "./list-new-credits.component.html",
  styleUrls: ["./list-new-credits.component.scss"],
})
export class ListNewCreditsComponent implements OnInit {
  isLoading: boolean = false;
  listNewCredits: INewCredits[] = [];
  total: number = 0;
  isNoData : boolean = false;

  constructor(
    private listNewCreditsService: ListNewCreditsService,
    private notification: NzNotificationService
  ) {}

  ngOnInit(): void {
    this.getAll();
  }

  getAll(): void {
    this.isLoading = true;
    this.listNewCreditsService
      .getNewCredits()
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.listNewCredits = response.result;
          this.isNoData = this.listNewCredits.length === 0 ? true : false;
          for (const iterator of this.listNewCredits) {
            this.total += parseInt(iterator.totalCredit, 10);
          }
        } else if (response.result === null) {
          this.createNotification("warning", "Algo salió mal", response.error);
        } 
        this.isLoading = false;
      });
  }

  createNotification(type: string, title: string, message: string): void {
    this.notification.create(type, title, message);
  }
}
