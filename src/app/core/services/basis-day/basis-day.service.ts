import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { HttpClient } from "@angular/common/http";
import { map, catchError } from "rxjs/operators";
import { of } from "rxjs";
import { IResponseHTTP } from "../../models/http.interface";
import { AUTH_KEYS } from "src/app/shared/constants/global.constants";
@Injectable({
  providedIn: "root",
})
export class BasisDayService {
  userId = sessionStorage.getItem("idGlobalUser") || "0";

  constructor(private http: HttpClient) {}

  save(total: any) {
    return this.http
      .post<any>(`${environment.urlpi}/basisday/register`, {
        UserId: parseInt(this.userId, 10),
        TotalMoney: total.toString(),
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

  getAll() {
    return this.http.get<any>(`${environment.urlpi}/basisday`).pipe(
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
