export interface IReportDaily {
  numPaymoney?: number;
  sumTotal?: number;
  basisDay?: number;
  expenses?: number;
  creditsNew?: number;
  creditsFinished?: number;
  totalCapitalCredits?: number;
  totalClavos?: number;
  creditInsurance?: number;
  cashDaily?: number;
  utility?: number;
}

export const DEFAULT_REPORT_DAILY: IReportDaily = {
  numPaymoney: 0,
  sumTotal: 0,
  basisDay: 0,
  expenses: 0,
  creditsNew: 0,
  creditsFinished: 0,
  totalCapitalCredits: 0,
  totalClavos:0,
  creditInsurance:0,
  cashDaily: 0,
  utility: 0
};
