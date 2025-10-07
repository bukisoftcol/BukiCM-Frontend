import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { HttpClient } from "@angular/common/http";
import { map, catchError } from "rxjs/operators";
import { of } from "rxjs";
import { IResponseHTTP } from "../../models/http.interface";

@Injectable({
  providedIn: "root",
})
export class ReportDailyService {
  constructor(private http: HttpClient) {}

  getNewCredits() {
    return this.http
      .get<any>(`${environment.urlapi}/credits/get-new-credits`)
      .pipe(
        map((request: IResponseHTTP): any => {
          return request;
        }),
        catchError((e) => {
          return of({
            error: e.error.message,
            result: null,
          });
        })
      );
  }

  getPaymentsByDate(startDate: string, endDate: string) {
    return this.http
      .post<any>(`${environment.urlapi}/paymoney/get-by-date`, {
        startDate: startDate,
        endDate: endDate,
      })
      .pipe(
        map((request: IResponseHTTP): any => {
          return {
            error: request.error,
            result: {
              totalCapitalCredits: request.result.totalCapitalCredits,
              totalClavos: request.result.totalClavos,
              creditsNew: request.result.creditsNew,
              creditsFinished: request.result.creditsFinished,
              numPaymoney: request.result.numPaymoney,
              paymoney: request.result.paymoney,
              expenses: request.result.expenses,
              utility: request.result.utility,
              creditInsurance: request.result.creditInsurance,
              basisDay: request.result.basisDay,
              cashDaily: request.result.cashDaily,
            },
            message: request.message,
          };
        }),
        catchError((e) => {
          return of({
            error: e.error.message,
            result: null,
          });
        })
      );
  }
}
