export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface Banco {
  id?: number;
  codigoDoBanco: string;
  nomeDoBanco: string;
  percentualDeJuros: number;
}

export interface Boleto {
  id: number;
  nomeDoPagador: string;
  cpfCnpjDoPagador: string;
  nomeDosBeneficiario: string;
  cpfCnpjDoBeneficiario: string;
  valor: number;
  dataDeVencimento: string;
  observacao?: string;
  bancoId: number;
  banco?: Banco;
  valorComJuros?: number;
}

export interface NovoBoleto {
  nomeDoPagador: string;
  cpfCnpjDoPagador: string;
  nomeDosBeneficiario: string;
  cpfCnpjDoBeneficiario: string;
  valor: number;
  dataDeVencimento: string;
  observacao?: string;
  bancoId: number;
}
