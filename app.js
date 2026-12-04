const schedules={semana:[['MANHÃ<br>COM SOUL','SOUL • FUNK • GROOVE','Manhã com soul','Um começo de dia com balanço e seleções que atravessam gerações.'],['MEMÓRIA<br>DE PISTA','FLASHBACK • CLÁSSICOS','Memória de pista','Discos, lembranças e encontros com os sons que marcaram época.'],['CONEXÃO<br>DJ','SETS • CULTURA DJ','Conexão DJ','Espaço proposto para sets convidados e novas conexões musicais.']],fim:[['RIO<br>CHARME','R&B • CHARME','Rio Charme','Uma seleção inspirada no balanço e na cultura dos bailes cariocas.'],['LADO<br>B','DESCOBERTAS • VINIL','Lado B','Um espaço para raridades, descobertas e histórias por trás dos discos.'],['PISTA<br>ABERTA','HOUSE • DANCE','Pista aberta','A energia da pista em uma proposta de seleção para o fim de semana.']]};
function render(day){document.querySelector('#shows').innerHTML=schedules[day].map(s=>`<article class="show"><div class="cover"><b>${s[0]}</b><span>DISCOTERJ / SELEÇÕES</span></div><div class="show-body"><small>${s[1]}</small><h3>${s[2]}</h3><p>${s[3]}</p></div></article>`).join('')};render('semana');document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-day]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b)});render(b.dataset.day)});
const audio = document.querySelector('#audio');
const status = document.querySelector('#status');
const play = document.querySelector('#play');
audio.volume = 0.7;

function setPlaying(playing) {
  document.body.classList.toggle('playing', playing);
  play.textContent = playing ? 'Ⅱ' : '▶︎';
  play.setAttribute('aria-label', playing ? 'Pausar transmissão' : 'Ouvir transmissão');
}

async function listen() {
  if (!audio.paused) {
    audio.pause();
    return;
  }
  status.textContent = 'Conectando à transmissão…';
  try {
    if (audio.error || audio.ended) audio.load();
    await audio.play();
  } catch (error) {
    if (error.name !== 'AbortError') showUnavailable();
  }
}

function showUnavailable() {
  setPlaying(false);
  status.textContent = 'Transmissão indisponível. Tente novamente.';
}

document.querySelectorAll('[data-listen]').forEach(button => button.addEventListener('click', listen));
play.addEventListener('click', listen);
document.querySelector('#volume').addEventListener('input', event => {
  audio.volume = Number(event.target.value);
});
audio.addEventListener('playing', () => {
  setPlaying(true);
  status.textContent = 'Reproduzindo: DISCOTERJ WEB RÁDIO';
});
audio.addEventListener('pause', () => {
  setPlaying(false);
  status.textContent = 'Transmissão pausada';
});
audio.addEventListener('waiting', () => {
  status.textContent = 'Carregando áudio…';
});
audio.addEventListener('error', showUnavailable);
audio.addEventListener('ended', () => {
  setPlaying(false);
  status.textContent = 'Transmissão encerrada';
});
