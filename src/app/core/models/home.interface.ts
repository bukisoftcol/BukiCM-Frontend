export namespace IHome {
  export interface IHomeResponse {
    error: null;
    result: Result[];
  }

  export interface Result {
    idCredit: number;
    position: number;
    name: string;
    lastName: string;
    colorNum: string;
    colorTag: string;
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
    idCustomer: number;
    isClavo: boolean;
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

  export interface IPayments {
    id: number
    creditsId: number;
    total: string;
    atCreated: string;
  }
}
