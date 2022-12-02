import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { HttpClient } from "@angular/common/http";
import { map, catchError } from "rxjs/operators";
import { of } from "rxjs";


@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private http: HttpClient) { }

  authentication(data: any) {
    return this.http
      .post<any>(`${environment.urlapi}/users/authenticate`, data)
      .pipe(
        map((request: any): any => {
          return request;
        }),
        catchError((e) => {
          return of({
            error: e.error.message,
            result: null
          });
        })
      );
  }
}
