// Interface mockup — ainda não faz integração com APIs

const fetchBtn = document.getElementById("fetchBtn");
const spotifyUrl = document.getElementById("spotifyUrl");
const tracksList = document.getElementById("tracksList");
const statusText = document.getElementById("statusText");
const progressBar = document.getElementById("progressBar");
const convertBtn = document.getElementById("convertBtn");
const clearBtn = document.getElementById("clearBtn");

function setStatus(text) {
  statusText.textContent = text;
}
function setProgress(p) {
  progressBar.style.width = p + "%";
}

fetchBtn.addEventListener("click", () => {
  const url = spotifyUrl.value.trim();
  if (!url) {
    setStatus("Cole a URL da playlist primeiro.");
    return;
  }
  setStatus("Buscando playlist (simulação)...");
  setProgress(20);
  setTimeout(() => {
    const sample = [];
    for (let i = 1; i <= 8; i++)
      sample.push({
        title: `Música Exemplo ${i}`,
        artist: `Artista ${i}`,
        album: `Álbum ${i}`,
      });
    renderTracks(sample);
    setStatus("Preview carregado — pronto para converter.");
    setProgress(100);
  }, 900);
});

clearBtn.addEventListener("click", () => {
  tracksList.innerHTML = "";
  setStatus("Limpo.");
  setProgress(0);
  spotifyUrl.value = "";
});

convertBtn.addEventListener("click", () => {
  if (!tracksList.children.length) {
    setStatus("Nenhuma faixa para converter.");
    return;
  }
  setStatus("Convertendo (simulação)...");
  setProgress(10);
  let p = 10;
  const t = setInterval(() => {
    p += 15;
    setProgress(p);
    if (p >= 100) {
      clearInterval(t);
      setStatus("Conversão concluída (mock).");
      setProgress(100);
    }
  }, 500);
});

function renderTracks(list) {
  tracksList.innerHTML = "";
  list.forEach((t, idx) => {
    const el = document.createElement("div");
    el.className = "track";
    el.innerHTML = `
      <div class="cover">${idx + 1}</div>
      <div class="meta"><strong>${t.title}</strong><span>${t.artist} — ${
      t.album
    }</span></div>
      <div class="actions"><button class="ghost">Procurar YT</button></div>
    `;
    tracksList.appendChild(el);
  });
}

// drag & drop mock
const dropzone = document.getElementById("dropzone");
["dragenter", "dragover"].forEach((e) =>
  dropzone.addEventListener(e, (ev) => {
    ev.preventDefault();
    dropzone.style.borderColor = "#2a9df4";
  })
);
["dragleave", "drop"].forEach((e) =>
  dropzone.addEventListener(e, (ev) => {
    ev.preventDefault();
    dropzone.style.borderColor = "rgba(255,255,255,0.04)";
  })
);

dropzone.addEventListener("drop", (ev) => {
  const f = ev.dataTransfer.files[0];
  if (!f) {
    setStatus("Arquivo inválido.");
    return;
  }
  setStatus(`Arquivo recebido: ${f.name} (simulação)`);
  setProgress(40);
  setTimeout(() => {
    const sample = [
      { title: "Faixa do JSON", artist: "Artista JSON", album: "Álbum JSON" },
    ];
    renderTracks(sample);
    setStatus("Preview do JSON carregado.");
    setProgress(100);
  }, 700);
});

setStatus("Pronto. Cole a URL e clique em Buscar.");
