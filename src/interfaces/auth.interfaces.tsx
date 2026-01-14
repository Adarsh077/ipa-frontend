export interface IAuthRegister {
  name: string;
  email: string;
  password: string;
}

export interface IAuthRegisterDto extends IAuthRegister {
  confirmPassword: string;
}