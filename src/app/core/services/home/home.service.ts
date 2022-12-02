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
    return this.http
      .get<any>(`${environment.urlapi}/credits`)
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

  setPayQuota(data: any) {
    return this.http
      .post<any>(`${environment.urlMockApi}/add-pay-quota`, data)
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
}
