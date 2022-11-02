import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { HttpClient } from "@angular/common/http";
import { map, catchError } from "rxjs/operators";
import { of } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class NewCreditService {
  constructor(private http: HttpClient) {}

  addCredit(data: any) {
    return this.http
      .post<any>(`${environment.urlMockApi}/new-credit`, data)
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

  getCustomer(identification: string) {
    return this.http
      .get(`${environment.urlMockApi}/get-customer/${identification}`)
      .pipe(
        map((request: any): any => {
          return request;
        }),
        catchError((e) => {
          console.log("An error has occurred");
          return of(false);
        })
      );
  }
}
