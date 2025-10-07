import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { HttpClient } from "@angular/common/http";
import { map, catchError } from "rxjs/operators";
import { of } from "rxjs";
import { IResponseHTTP } from "../../models/http.interface";

@Injectable({
  providedIn: "root",
})
export class NewCreditService {
  constructor(private http: HttpClient) {}

  save(idCustomer: number, data: any, position: number) {
    return this.http
      .post<any>(`${environment.urlapi}/credits/register`, {
        Position: data?.position || position,
        CustomersId: idCustomer,
        CapitalValue: data?.capitalValue.toString(),
        Interests: data?.interests.toString(),
        TotalCredit: data?.totalCredit.toString(),
        QuotaValue: data?.quotaValue.toString(),
        PaymentId: parseInt(data?.typePayment, 10),
        QuotaNumbers: data?.quotaNumbers.toString(),
        CreditInsurance: data?.creditInsurance.toString(),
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

  update(idCustomer: number, data: any, position: number, idCredit: number) {
    return this.http
      .put<any>(`${environment.urlapi}/credits/${idCredit}`, {
        Position: data?.position || position,
        CustomersId: idCustomer,
        CapitalValue: data?.capitalValue.toString(),
        Interests: data?.interests.toString(),
        TotalCredit: data?.totalCredit.toString(),
        QuotaValue: data?.quotaValue.toString(),
        PaymentId: parseInt(data?.typePayment, 10),
        QuotaNumbers: data?.quotaNumbers.toString(),
        CreditInsurance: data?.creditInsurance.toString(),
      })
      .pipe(
        map((request: IResponseHTTP): any => {
          return {
            error: null,
            result: null,
            message: request.message,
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

  getCreditByCustomer(idCustomer: number) {
    return this.http
      .get<any>(`${environment.urlapi}/credits/get-by-customer/${idCustomer}`)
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

  getCustomerByIdentification(identification: string) {
    return this.http
      .get(
        `${environment.urlapi}/customers/get-by-identification/${identification}`
      )
      .pipe(
        map((request: any): any => {
          return request;
        }),
        catchError((e) => {
          return of({
            message: e.error.message,
            result: null,
            error: true,
          });
        })
      );
  }

  getAllCustomers() {
    return this.http.get<any>(`${environment.urlapi}/customers`).pipe(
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

  getCustomerById(id: number) {
    return this.http.get<any>(`${environment.urlapi}/customers/${id}`).pipe(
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

  updateCustomer(id: number, data: any) {
    return this.http
      .put<any>(`${environment.urlapi}/customers/${id}`, {
        Name: data?.name,
        LastName: data?.lastName,
        Identification: data?.identification.toString(),
        Neighborhood: data?.neighborhood,
        Address: data?.address,
        Career: data?.career,
        Phone: data?.phone.toString(),
        ReferenceName: data?.referenceName,
        ReferencePhone: data?.referencePhone.toString(),
        Email: "none",
        Position: -256,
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

  saveCustomer(data: any) {
    return this.http
      .post<any>(`${environment.urlapi}/customers/register`, {
        name: data?.name,
        lastName: data?.lastName,
        identification: data?.identification.toString(),
        neighborhood: data?.neighborhood,
        address: data?.address,
        career: data?.career,
        phone: data?.phone.toString(),
        referenceName: data?.referenceName,
        referencePhone: data?.referencePhone.toString(),
        Email: "none",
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
}
