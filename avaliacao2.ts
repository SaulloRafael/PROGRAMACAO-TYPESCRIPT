
// Cadastro de alunos TypeScript

// Interface
interface IAluno {
    nome: string;
    curso: string;
    calcularMedia(): number;
    verificarSituacao(): string;
}

// Classe Aluno
class Aluno implements IAluno {

    nome: string;
    curso: string;
    private nota1: number;
    private nota2: number;

    // Construtor
    constructor(nome: string, curso: string, nota1: number, nota2: number) {
        this.nome = nome;
        this.curso = curso;
        this.nota1 = 0;
        this.nota2 = 0;

        this.alterarNotas(nota1, nota2);
    }

    // Método para validar e alterar as notas
    alterarNotas(nota1: number, nota2: number): void {
        if (nota1 >= 0 && nota1 <= 10 &&
            nota2 >= 0 && nota2 <= 10) {

            this.nota1 = nota1;
            this.nota2 = nota2;

        } else {
            console.log("Notas inválidas.");
        }
    }

    // Método para calcular a média
    calcularMedia(): number {
        return (this.nota1 + this.nota2) / 2;
    }

    // Método para verificar a situação
    verificarSituacao(): string {
        if (this.calcularMedia() >= 7) {
            return "Aprovado";
        } else {
            return "Reprovado";
        }
    }
}

// Criação dos objetos
const aluno1 = new Aluno("Ana", "Engenharia Civil", 8, 7);
const aluno2 = new Aluno("Bruno", "Engenharia Civil", 6, 5);
const aluno3 = new Aluno("Carlos", "Engenharia Civil", 9, 8);

// Lista de alunos
const alunos = [aluno1, aluno2, aluno3];

// Exibição dos resultados
for (let i = 0; i < alunos.length; i++) {
    console.log("Nome: " + alunos[i].nome);
    console.log("Curso: " + alunos[i].curso);
    console.log("Média: " + alunos[i].calcularMedia());
    console.log("Situação: " + alunos[i].verificarSituacao());
    console.log("----------------------");
}

// Teste de alteração inválida
console.log("Teste de alteração das notas de Ana:");
aluno1.alterarNotas(11, 8);
console.log("Média mantida: " + aluno1.calcularMedia());
