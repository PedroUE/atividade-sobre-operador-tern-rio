const nota = 6.5;
const situacao = nota >= 7 
    ? "Aprovado" 
    : nota >= 5 
        ? "Recuperação" 
        : "Reprovado";

console.log(situacao);