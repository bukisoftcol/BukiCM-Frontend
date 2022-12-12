import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { HttpClient } from "@angular/common/http";
import { map, catchError } from "rxjs/operators";
import { of } from "rxjs";
import { IResponseHTTP } from "../../models/http.interface";

@Injectable({
  providedIn: "root",
})
export class HomeService {
  constructor(private http: HttpClient) {}

  getCredits() {
    return this.http.get<any>(`${environment.urlapi}/credits`).pipe(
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

  setPayQuota(idCredit: number, payment: string) {
    return this.http
      .post<any>(`${environment.urlMockApi}/paymoney`, {
        CreditsId: idCredit,
        Total: payment,
      })
      .pipe(
        map((request: any): any => {
          return request;
        }),
        catchError((e) => {
          console.log(`An error has occurred: ${e}`);
          return of(false);
        })
      );
  }

  liquidCredit(id: number, position : number) {
    return this.http
      .put<any>(`${environment.urlapi}/credits/liquidate-credit/${id}`, {
        position: position
      })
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

  getPayments(idCredit: number) {
    return this.http
      .get<any>(`${environment.urlapi}/paymoney/${idCredit}`)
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

  updateDetailsCustomer(id: number) {
    return this.http.put<any>(`${environment.urlapi}/customers/${id}`, {}).pipe(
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
}
