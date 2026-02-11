"use strict";

// Criando uma array de objetos (Alunos):
var alunos = [{
  aluno: "Alef",
  nota: 10
}, {
  aluno: "Bruna",
  nota: 3
}, {
  aluno: "Camila",
  nota: 6
}, {
  aluno: "Daniela",
  nota: 7
}, {
  aluno: "Ezequiel",
  nota: 8
}, {
  aluno: "Ferdinando",
  nota: 5
}];
var filtrarAprovados = function filtrarAprovados(listaDeAlunos) {
  return listaDeAlunos.filter(function (aluno) {
    return aluno.nota >= 6;
  });
};

// Testando a função
var aprovados = filtrarAprovados(alunos);
console.log('--- Lista de Alunos Aprovados ---');
console.log(aprovados);