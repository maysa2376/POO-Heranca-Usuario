// src/models/Animal.ts
export class Usuario {
  #nome: string;
  #email: string
  #senha: string;
  

  constructor(nome: string, email: string) {
    this.#nome = nome;
    this.#email = email;
    this.#senha = 'abc';//senha padrão

  }

  getNome(): string {
    return this.#nome;
  }
  getEmail(): string{
    return this.#email;
  }

  autenticar(senha: string): boolean {
    return this.#senha === senha;
  }
}