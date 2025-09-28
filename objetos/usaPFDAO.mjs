import PF from './pessoas/PF.js';
import PFDAO from './pessoas/DAOs/PFDAO.mjs';

import Endereco from './pessoas/Endereco.js';
import Telefone from './pessoas/Telefone.js';
import Titulo from './pessoas/Titulo.js';

// === Instância da Pessoa Física ===
const pf = new PF();
pf.setNome("José da Silva");
pf.setEmail("jose@ifb.edu.br");
pf.setCPF("123.456.789-00");

// Endereço
const end = new Endereco();
end.setLogradouro("Rua das Flores, 100");
end.setCep("70000-000");
pf.setEndereco(end);

// Telefones
const fone1 = new Telefone();
fone1.setDdd("61");
fone1.setNumero("98888-7777");
pf.addTelefone(fone1);

const fone2 = new Telefone();
fone2.setDdd("62");
fone2.setNumero("97777-6666");
pf.addTelefone(fone2);

// Título Eleitoral
const titulo = new Titulo();
titulo.setNumero("123456789");
titulo.setZona("010");
titulo.setSecao("123");
pf.setTitulo(titulo);

// === DAO ===
const pfdao = new PFDAO(pf);

// Testes
const x = pfdao.toJSON();
pfdao.saveJSON();

console.log(x);
console.log(JSON.stringify(x));
console.log(pfdao.recoveryJSON());

