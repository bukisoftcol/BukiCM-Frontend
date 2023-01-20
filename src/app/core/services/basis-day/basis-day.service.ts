import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { HttpClient } from "@angular/common/http";
import { map, catchError } from "rxjs/operators";
import { of } from "rxjs";
import { IResponseHTTP } from "../../models/http.interface";
@Injectable({
  providedIn: "root",
})
export class BasisDayService {
  constructor(private http: HttpClient) {}

  save(total: any) {
    const userId = sessionStorage.getItem("idGlobalUser") || "0";
    return this.http
      .post<any>(`${environment.urlapi}/basisday/register`, {
        UserId: parseInt(userId, 10),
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
    return this.http.get<any>(`${environment.urlapi}/basisday`).pipe(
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

  delete(id: number) {
    return this.http.delete<any>(`${environment.urlapi}/basisday/${id}`).pipe(
      map((request: IResponseHTTP): any => {
        return {
          result: [],
          error: null,
          message: request,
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
