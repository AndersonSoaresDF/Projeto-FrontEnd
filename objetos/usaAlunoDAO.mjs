import Aluno from './pessoas/Aluno.js';
import AlunoDAO from './pessoas/DAOs/AlunoDAO.mjs';

import Endereco from './pessoas/Endereco.js';
import Telefone from './pessoas/Telefone.js';
import Titulo from './pessoas/Titulo.js';

// === Instância do Aluno (herda de PF) ===
const aluno = new Aluno();
aluno.setNome("Maria Oliveira");
aluno.setEmail("maria@ifb.edu.br");
aluno.setCPF("987.654.321-00");
aluno.setMatricula("20250001");
aluno.setCurso("Informática");

// Endereço
const end = new Endereco();
end.setLogradouro("Av. Central, 200");
end.setCep("72000-000");
aluno.setEndereco(end);

// Telefones
const fone1 = new Telefone();
fone1.setDdd("61");
fone1.setNumero("96666-5555");
aluno.addTelefone(fone1);

const fone2 = new Telefone();
fone2.setDdd("62");
fone2.setNumero("95555-4444");
aluno.addTelefone(fone2);

// Título Eleitoral
const titulo = new Titulo();
titulo.setNumero("987654321");
titulo.setZona("020");
titulo.setSecao("456");
aluno.setTitulo(titulo);

// === DAO ===
const alunodao = new AlunoDAO(aluno);

// Testes
const y = alunodao.toJSON();
alunodao.saveJSON();

console.log(y);
console.log(JSON.stringify(y));
console.log(alunodao.recoveryJSON());
