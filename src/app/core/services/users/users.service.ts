import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { HttpClient } from "@angular/common/http";
import { map, catchError } from "rxjs/operators";
import { of } from "rxjs";
import { IResponseHTTP } from "../../models/http.interface";

@Injectable({
  providedIn: "root",
})
export class UsersService {
  constructor(private http: HttpClient) {}

  getByIdentification(identification: string) {
    return this.http
      .get<any>(
        `${environment.urlapi}/users/get-by-identification/${identification}`
      )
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

  getByUserName(userName: string) {
    return this.http
      .get<any>(`${environment.urlapi}/users/get-by-username/${userName}`)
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

  save(data: any) {
    return this.http
      .post<any>(`${environment.urlapi}/users/register`, this.dataForm(data))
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

  update(id: number, data: any) {
    return this.http
      .put<any>(`${environment.urlapi}/users/${id}`, this.dataForm(data))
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

  delete(id: number) {
    return this.http.delete<any>(`${environment.urlapi}/users/${id}`).pipe(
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

  dataForm(data: any) {
    return {
      FirstName: data.name,
      LastName: data.lastName,
      Username: data.userName,
      Email: "none@email.com",
      RolesId: parseInt(data.idRol, 10) ,
      Password: data.password === '%&@432_ATH' ? '' : data.password,
      identification: data.identification.toString(),
      phone: data.phone.toString(),
    };
  }
}
