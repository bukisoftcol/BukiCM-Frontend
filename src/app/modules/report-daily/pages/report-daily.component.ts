import { Component, OnInit } from "@angular/core";
import { NzButtonSize } from "ng-zorro-antd/button";
import { NzModalService } from "ng-zorro-antd/modal";
import { ReportDailyService } from "src/app/core/services/report-daily/report-daily.service";
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { IResponseHTTP } from "src/app/core/models/http.interface";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { format, formatISO } from "date-fns";
import {
  DEFAULT_REPORT_DAILY,
  IReportDaily,
} from "src/app/core/models/report-daily";

@UntilDestroy()
@Component({
  selector: "app-report-daily",
  templateUrl: "./report-daily.component.html",
  styleUrls: ["./report-daily.component.scss"],
})
export class ReportDailyComponent implements OnInit {
  size: NzButtonSize = "large";
  dateSelected: string = "";
  date = null;
  isLoading: boolean = false;
  reportDaily: IReportDaily = DEFAULT_REPORT_DAILY;
  isReportView : boolean = false;

  constructor(
    private modal: NzModalService,
    private reportDailyService: ReportDailyService,
    private notification: NzNotificationService
  ) {}

  ngOnInit(): void {}

  onChange(result: Date): void {

    this.isReportView = result === null ? false : false;
    let getResult = result !== null ? format(result, "dd/M/yyy") : null;
    this.dateSelected = getResult?.toString() || "";
  }

  getPaymentsByDate(): void {
    this.isLoading = true;
    if (this.dateSelected !== "") {
      this.reportDailyService
        .getPaymentsByDate(this.dateSelected)
        .pipe(untilDestroyed(this))
        .subscribe((response: IResponseHTTP) => {
          if (response.error === null) {
            this.reportDaily = {
              ...this.reportDaily,
              numPaymoney: response.result.numPaymoney,
              sumTotal: response.result.sumTotal,
              basisDay: response.result.basisDay,
              expenses: response.result.expenses,
              creditsFinished : response.result.creditsFinished,
              creditsNew : response.result.creditsNew,
              totalCapitalCredits: response.result.totalCapitalCredits,
              totalClavos : response.result.totalClavos,
              creditInsurance : response.result.creditInsurance,
              cashDaily : response.result.cashDaily,
              utility : response.result.utility
            };            
            this.isReportView = true;
            
          } else if (response.result === null) {
            this.createNotification(
              "error",
              "Algo salió mal",
              "Verifica tu conexión a internet e intentalo nuevamente."
            );
          }
          this.isLoading = false;
        });
    } else {
      this.createNotification(
        "warning",
        "Olvidates algo",
        "Debes seleccionar una fecha para continuar."
      );
    }
  }

  createNotification(type: string, title: string, message: string): void {
    this.notification.create(type, title, message);
  }
}
