const usuarios = [
  { nome: "Ana", ativo: true },
  { nome: "Carlos", ativo: false },
  { nome: "Bruna", ativo: true }
];

const statusUsuarios = usuarios.map(u => 
  u.ativo ? `${u.nome} - Ativo` : `${u.nome} - Inativo`
);

console.log(statusUsuarios);