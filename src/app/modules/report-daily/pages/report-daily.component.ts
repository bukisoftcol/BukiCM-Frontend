import { Component, OnInit, ViewChild } from "@angular/core";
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
import { NzDatePickerComponent } from "ng-zorro-antd/date-picker";

@UntilDestroy()
@Component({
  selector: "app-report-daily",
  templateUrl: "./report-daily.component.html",
  styleUrls: ["./report-daily.component.scss"],
})
export class ReportDailyComponent implements OnInit {
  size: NzButtonSize = "large";
  dateSelected: string = "";

  startDateSelected: string = "";
  endDateSelected: string = "";

  date = null;
  isLoading: boolean = false;
  reportDaily: IReportDaily = DEFAULT_REPORT_DAILY;
  isReportView: boolean = false;

  startValue: Date | null = null;
  endValue: Date | null = null;
  searchType: any;
  isRange: boolean = false;
  isDaily: boolean = false;

  @ViewChild("endDatePicker") endDatePicker!: NzDatePickerComponent;

  constructor(
    private modal: NzModalService,
    private reportDailyService: ReportDailyService,
    private notification: NzNotificationService
  ) {}

  disabledStartDate = (startValue: Date): boolean => {
    if (!startValue || !this.endValue) {
      return false;
    }

    return startValue.getTime() > this.endValue.getTime();
  };

  disabledEndDate = (endValue: Date): boolean => {
    if (!endValue || !this.startValue) {
      return false;
    }
    return endValue.getTime() <= this.startValue.getTime();
  };

  handleStartOpenChange(open: boolean): void {
    if (!open) {
      this.endDatePicker.open();
    }
    this.isReportView = open === null ? false : false;
  }

  handleEndOpenChange(open: boolean): void {
    this.isReportView = open === null ? false : false;
  }

  ngOnInit(): void {}

  onChange(result: Date): void {
    this.isReportView = result === null ? false : false;
    let getResult = result !== null ? format(result, "d/M/yyy") : null;
    this.dateSelected = getResult?.toString() || "";
  }

  convertDate(): void {
    let getStartDate =
      this.startValue !== null ? format(this.startValue, "d/M/yyy") : null;
    this.startDateSelected = getStartDate?.toString() || "";

    let getEndDate =
      this.endValue !== null ? format(this.endValue, "d/M/yyy") : null;
    this.endDateSelected = getEndDate?.toString() || "";
  }

  getPaymentsByDate(): void {
    if (this.searchType == 1) {
      this.startDateSelected = this.dateSelected;
      this.endDateSelected = this.dateSelected;
    } else {
      this.convertDate();
    }

    if (this.startDateSelected !== "" && this.endDateSelected !== "") {
      this.isLoading = true;
      this.reportDailyService
        .getPaymentsByDate(this.startDateSelected, this.endDateSelected)
        .pipe(untilDestroyed(this))
        .subscribe((response: IResponseHTTP) => {
          if (response.error === null) {
            this.reportDaily = {
              ...this.reportDaily,
              numPaymoney: response.result.numPaymoney,
              paymoney: response.result.paymoney,
              basisDay: response.result.basisDay,
              expenses: response.result.expenses,
              creditsFinished: response.result.creditsFinished,
              creditsNew: response.result.creditsNew,
              totalCapitalCredits: response.result.totalCapitalCredits,
              totalClavos: response.result.totalClavos,
              creditInsurance: response.result.creditInsurance,
              cashDaily: response.result.cashDaily,
              utility: response.result.utility,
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
        "Debes seleccionar un rango de fechas para continuar."
      );
    }
  }

  createNotification(type: string, title: string, message: string): void {
    this.notification.create(type, title, message);
  }

  selectTypeSearch(): void {
    this.isReportView = false;
    if (this.searchType == 1) {
      this.isDaily = true;
      this.isRange = false;
    } else {
      this.isDaily = false;
      this.isRange = true;
    }
  }
}
