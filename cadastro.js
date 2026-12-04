'use strict';
const cadastro = document.getElementById('cadastro');
cadastro.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!cadastro.reportValidity()) return;
  const fields = [
    ['Nome artístico', 'nome'], ['End:', 'endereco'], ['Tel', 'telefone'],
    ['RG:', 'rg'], ['CPF', 'cpf'], ['E-mail', 'email']
  ];
  const body = fields.map(([label, id]) => `${label} ${document.getElementById(id).value.trim()}`).join('\r\n');
  window.location.href = `mailto:djsandragal@discoterj.com.br?subject=${encodeURIComponent('Cadastro de DJ — DISCOTERJ')}&body=${encodeURIComponent(body)}`;
});
