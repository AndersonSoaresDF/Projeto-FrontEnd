import { localStorage } from './localStorage.mjs';
import PF from '../PF.js';

export default class PFDAO {
  #pf;

  constructor(pf) {
    if (pf instanceof PF) {
      this.#pf = pf;
    }
  }

  toJSON() {
    let fones = [];
    for (let fone of this.#pf.getTelefones()) {
      fones.push({
        ddd: fone.getDdd(),
        numero: fone.getNumero(),
      });
    }

    return {
      nome: this.#pf.getNome(),
      email: this.#pf.getEmail(),
      cpf: this.#pf.getCPF(),
      tituloEleitoral: {
        numero: this.#pf.getTitulo().getNumero(),
        zona: this.#pf.getTitulo().getZona(),
        secao: this.#pf.getTitulo().getSecao(),
      },
      endereco: {
        logradouro: this.#pf.getEndereco().getLogradouro(),
        cep: this.#pf.getEndereco().getCep(),
      },
      telefone: fones,
    };
  }

  saveJSON() {
    // armazena no localStorage a string JSON
    localStorage.setItem('pf', JSON.stringify(this.toJSON()));
  }

  recoveryJSON() {
    // recupera e transforma em objeto JS
    return JSON.parse(localStorage.getItem('pf'));
  }
}
