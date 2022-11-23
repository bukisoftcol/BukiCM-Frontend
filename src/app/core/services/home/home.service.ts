import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { HttpClient } from "@angular/common/http";
import { map, catchError } from "rxjs/operators";
import { of } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class HomeService {
  constructor(private http: HttpClient) {}

  getCredits() {
    let response: any;

    return this.http.get(`${environment.urlMockApi}/get-all`).pipe(
      map((request: any): any => {
        response = request;
        return response;
      }),
      catchError((e) => {
        console.log(`Ops there is a error: ${e.error.message}`);
        return of(false);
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
