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
        endDate : endDate
      })
      .pipe(
        map((request: IResponseHTTP): any => {
          let sumTotal = 0;
          let basisDay = 0;
          let expenses = 0;
          let creditsNew = 0;
          let creditsFinished = 0;
          let capitalCredit = 0;

          for (let index = 0; index < request.result.paymoney.length; index++) {
            sumTotal += parseInt(request.result.paymoney[index].total, 10);
          }

          for (let index = 0; index < request.result.basisDay.length; index++) {
            basisDay += parseInt(request.result.basisDay[index].totalMoney, 10);
          }

          for (let index = 0; index < request.result.expenses.length; index++) {
            expenses += parseInt(
              request.result.expenses[index].totalExpenses,
              10
            );
          }

          for (
            let index = 0;
            index < request.result.creditsNew.length;
            index++
          ) {
            creditsNew += parseInt(
              request.result.creditsNew[index].totalCredit,
              10
            );

            capitalCredit += parseInt(
              request.result.creditsNew[index].capitalValue,
              10
            ); 
          }

          for (
            let index = 0;
            index < request.result.creditsFinished.length;
            index++
          ) {
            creditsFinished += parseInt(
              request.result.creditsFinished[index].capitalValue,
              10
            );
          }

          return {
            error: request.error,
            result: {
              sumTotal: sumTotal,
              numPaymoney: request.result.paymoney.length,
              basisDay: basisDay,
              expenses: expenses,
              creditsNew: creditsNew,
              creditsFinished: creditsFinished,
              totalCapitalCredits: request.result.totalCapitalCredits,
              totalClavos: request.result.totalClavos,
              creditInsurance: request.result.creditInsurance,
              cashDaily: sumTotal - capitalCredit,
              utility: request.result.utility,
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
