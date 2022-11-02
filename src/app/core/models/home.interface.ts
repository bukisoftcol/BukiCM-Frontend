export namespace IHome {
  export interface IHomeResponse {
    error: null;
    result: Result[];
  }

  export interface Result {
    id: number;
    uuid: number;
    name: string;
    lastName: string;
    colorNum: string;
    colorTag: string;
    details: Details;
  }

  export interface Details {
    startDate: string;
    finishDate: string;
    identification: string;
    neighborhood: string;
    address: string;
    carrer: string;
    phone: string;
    reference: string;
    phoneReference: string;
    totalCredit: string;
    quotaValue: string;
    quotasPaid: number;
    paymentBalance: string;
  }
}
