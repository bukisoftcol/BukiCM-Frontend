export interface IResponseHTTP {
  error: null;
  result: IResult;
  message?: string;
}

export interface IResult {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  rolesId: number;
  phone: string;
  identification: string;
}
