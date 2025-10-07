import { Injectable } from '@angular/core';
import { environment } from "src/environments/environment";
import { HttpClient } from "@angular/common/http";
import { map, catchError } from "rxjs/operators";
import { of } from "rxjs";
import { IResponseHTTP } from '../../models/http.interface';
@Injectable({
  providedIn: 'root'
})
export class ResetColorsTagService {

  constructor(private http: HttpClient) { }


  resetTagColors() {
    return this.http
      .post<any>(`${environment.urlapi}/ResetTagsColors/resetColors`, { flag : true })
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
}
