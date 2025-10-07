export interface IReportDaily {
  totalCapitalCredits?: number;
  totalClavos?: number;
  creditsNew?: number;
  creditsFinished?: number;
  numPaymoney?: number;
  paymoney?: number;
  expenses?: number;
  utility?: number;
  creditInsurance?: number;
  basisDay?: number;
  cashDaily?: number;
}

export const DEFAULT_REPORT_DAILY: IReportDaily = {
  numPaymoney: 0,
  paymoney: 0,
  basisDay: 0,
  expenses: 0,
  creditsNew: 0,
  creditsFinished: 0,
  totalCapitalCredits: 0,
  totalClavos: 0,
  creditInsurance: 0,
  cashDaily: 0,
  utility: 0,
};
