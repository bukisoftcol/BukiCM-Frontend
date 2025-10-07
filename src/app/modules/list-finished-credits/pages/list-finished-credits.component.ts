import { Component, OnInit } from "@angular/core";
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { IResponseHTTP } from "src/app/core/models/http.interface";
import { INewCredits } from "src/app/core/models/list-new-credits.interface";
import { ListFinishedCreditsService } from "src/app/core/services/list-finished-credits/list-finished-credits.service";

@UntilDestroy()
@Component({
  selector: "app-list-finished-credits",
  templateUrl: "./list-finished-credits.component.html",
  styleUrls: ["./list-finished-credits.component.scss"],
})
export class ListFinishedCreditsComponent implements OnInit {
  isLoading: boolean = false;
  listFinishedCredits: INewCredits[] = [];
  total: number = 0;
  isNoData: boolean = false;

  constructor(
    private listFinishedCreditsService: ListFinishedCreditsService,
    private notification: NzNotificationService
  ) {}

  ngOnInit(): void {
    this.getAll();
  }

  getAll(): void {
    this.isLoading = true;
    this.listFinishedCreditsService
      .getFinishedCredits()
      .pipe(untilDestroyed(this))
      .subscribe((response: IResponseHTTP) => {
        if (response.error === null) {
          this.listFinishedCredits = response.result;
          this.isNoData = this.listFinishedCredits.length === 0 ? true : false;
          for (const iterator of this.listFinishedCredits) {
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
