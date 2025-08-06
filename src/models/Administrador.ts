// src/models/Administrador.ts
import { Usuario } from './Usuario';

export class Administrador extends Usuario {
  #codigoSeguranca: string;

  constructor(nome: string, email: string) {
    super(nome, email);
    this.#codigoSeguranca = '123'; // Código de segurança padrão
  }

  getCodigoSeguranca(): string {
    return this.#codigoSeguranca;
  }

  autenticarComCodigo(senha: string, codigo: string): boolean {
    return this.autenticar(senha) && this.#codigoSeguranca === codigo;
  }
}
