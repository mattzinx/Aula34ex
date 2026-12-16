const formRecuperacao = document.getElementById('form-recuperacao');
const inputEmail = document.getElementById('email-rec');
const campoNovaSenha = document.getElementById('campo-nova-senha');
const inputNovaSenha = document.getElementById('nova-senha');
const btnRecuperar = document.getElementById('btn-recuperar');
const mensagemBox = document.getElementById('mensagem-recuperacao');

let indiceUsuarioEncontrado = -1;

const mostrarMensagem = (texto, tipo = 'info') => {
  mensagemBox.className = `alert alert-${tipo} mt-3`;
  mensagemBox.textContent = texto;
};

const processarRecuperacao = (event) => {
  event.preventDefault();

  const emailDigitado = inputEmail.value.trim().toLowerCase();
  const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios') || '[]');

  if (indiceUsuarioEncontrado === -1) {
    const indice = usuariosSalvos.findIndex(
      (user) => user.email.trim().toLowerCase() === emailDigitado
    );

    if (indice === -1) {
      mostrarMensagem('E-mail não encontrado nos cadastros deste navegador.', 'danger');
      return;
    }

    indiceUsuarioEncontrado = indice;
    inputEmail.disabled = true;
    campoNovaSenha.classList.remove('d-none');
    inputNovaSenha.required = true;
    inputNovaSenha.focus();
    btnRecuperar.textContent = 'Salvar nova senha';
    mostrarMensagem(`Conta encontrada para ${usuariosSalvos[indice].nome}. Digite sua nova senha.`, 'success');
    return;
  }


  const novaSenha = inputNovaSenha.value.trim();
  if (!novaSenha) {
    mostrarMensagem('Digite uma nova senha válida.', 'warning');
    return;
  }

  usuariosSalvos[indiceUsuarioEncontrado].senha = novaSenha;
  localStorage.setItem('usuarios', JSON.stringify(usuariosSalvos));

  mostrarMensagem('Senha atualizada com sucesso! Redirecionando para o login...', 'success');
  setTimeout(() => {
    window.location.href = '../login/login.html';
  }, 1200);
};

formRecuperacao.addEventListener('submit', processarRecuperacao);