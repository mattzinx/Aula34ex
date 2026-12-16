const formCadastro = document.getElementById('form-cadastro');

const cadastrarUsuario = (event) => {

  event.preventDefault();

  const senha = document.getElementById('cad-senha').value;
  const confirmarSenha = document.getElementById('conf-senha').value;


  if (senha !== confirmarSenha) {
    alert('As senhas não coincidem!');
    return;
  }

  const listaRecuperada = JSON.parse(localStorage.getItem('usuarios') || '[]');

  const novaLista = [
    ...listaRecuperada,
    {
      nome: document.getElementById('nome').value,
      email: document.getElementById('cad-email').value,
      nascimento: document.getElementById('nascimento').value,
      senha: senha,
      rg: document.getElementById('rg').value,
      cpf: document.getElementById('cpf').value,
      endereco: document.getElementById('endereco').value,
      cep: document.getElementById('cep').value,
      cidade: document.getElementById('cidade').value,
      estado: document.getElementById('estado').value,
      pais: document.getElementById('pais').value
    }
  ];


  localStorage.setItem('usuarios', JSON.stringify(novaLista));

  alert('Cadastro realizado com sucesso!');
  window.location.href = '../login/login.html';
};


formCadastro.addEventListener('submit', cadastrarUsuario);