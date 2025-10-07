import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { HttpClient } from "@angular/common/http";
import { map, catchError } from "rxjs/operators";
import { of } from "rxjs";
import { IResponseHTTP } from "../../models/http.interface";

@Injectable({
  providedIn: "root",
})
export class ExpensesService {
  
  constructor(private http: HttpClient) {    
  }

  save(observation: string, total: string) {
    const userId = sessionStorage.getItem("idGlobalUser") || "0";
    return this.http
      .post<any>(`${environment.urlapi}/expenses/register`, {
        UserId: parseInt(userId, 10),
        TotalExpenses: total.toString(),
        Observation: observation,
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
    return this.http.get<any>(`${environment.urlapi}/expenses`).pipe(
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

  delete(id : number) {
    const userId = sessionStorage.getItem("idGlobalUser") || "0";
    return this.http
      .delete<any>(`${environment.urlapi}/expenses/${id}`)
      .pipe(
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
