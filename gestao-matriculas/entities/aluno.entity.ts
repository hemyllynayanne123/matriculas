export class Aluno {
  codigo_matricula: string;
  nome_completo: string;
  situacao: string;
  acompanhamento: string;


  constructor(
    codigo_matricula: string,
    nome_completo: string,
    acompanhamento: string,
    situacao?: string,
  ) {
    this.codigo_matricula = codigo_matricula;
    this.nome_completo = nome_completo;
    this.acompanhamento = acompanhamento;


    if (situacao === 'Evadido Desistente') {
      this.situacao = situacao;
    } else {
      this.situacao = 'Cursando';
    }
  }
}

