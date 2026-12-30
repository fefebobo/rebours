const PASSWORD_SECRET = "fred";

const lockScreen = document.getElementById("lock-screen");
const lockCard = document.querySelector(".lock-card");
const lockForm = document.getElementById("lock-form");
const passwordInput = document.getElementById("password-input");
const togglePasswordBtn = document.getElementById("toggle-password");
const lockError = document.getElementById("lock-error");
const appEl = document.getElementById("app");

const messagesContainer = document.getElementById("messages-container");
const typingStatus = document.getElementById("typing-status");
const replayBtn = document.getElementById("replay-btn");
const lockBtn = document.getElementById("lock-btn");
const mobileLockBtn = document.getElementById("mobile-lock-btn");
const themeToggleBtn = document.getElementById("theme-toggle");
const mobileThemeBtn = document.getElementById("mobile-theme-btn");
const composerForm = document.getElementById("composer-form");
const composerInput = document.getElementById("composer-input");
const quickExcuseBtn = document.getElementById("quick-excuse-btn");
const chatSearch = document.getElementById("chat-search");

let isReplaying = false;
let replayTimeouts = [];

// Illustrations SVG pour les "photos" envoyées dans la conversation
const MEDIA_SVGS = {
  spatzle: `
    <svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgSpatzle" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3d2817"/>
          <stop offset="100%" stop-color="#1e140c"/>
        </linearGradient>
      </defs>
      <rect width="320" height="190" fill="url(#bgSpatzle)"/>
      <ellipse cx="160" cy="112" rx="112" ry="62" fill="#f5efe6" stroke="#d8cfc2" stroke-width="4"/>
      <ellipse cx="160" cy="108" rx="92" ry="48" fill="#e7b84b"/>
      <!-- Spätzle & fromage fondu -->
      <g fill="#f7d560" stroke="#c89223" stroke-width="1.5">
        <ellipse cx="120" cy="102" rx="16" ry="7" transform="rotate(-18 120 102)"/>
        <ellipse cx="148" cy="95" rx="18" ry="7" transform="rotate(14 148 95)"/>
        <ellipse cx="182" cy="100" rx="17" ry="7" transform="rotate(-10 182 100)"/>
        <ellipse cx="204" cy="114" rx="15" ry="7" transform="rotate(24 204 114)"/>
        <ellipse cx="134" cy="120" rx="18" ry="7" transform="rotate(8 134 120)"/>
        <ellipse cx="168" cy="122" rx="17" ry="7" transform="rotate(-15 168 122)"/>
        <ellipse cx="155" cy="108" rx="19" ry="7" transform="rotate(4 155 108)"/>
      </g>
      <!-- Lardons & ciboulette -->
      <g fill="#b5442a">
        <rect x="130" y="96" width="10" height="6" rx="2" transform="rotate(12 130 96)"/>
        <rect x="176" y="108" width="10" height="6" rx="2" transform="rotate(-20 176 108)"/>
        <rect x="150" y="118" width="9" height="6" rx="2" transform="rotate(25 150 118)"/>
      </g>
      <g fill="#4f9d45">
        <circle cx="142" cy="104" r="2.5"/>
        <circle cx="164" cy="96" r="2.5"/>
        <circle cx="188" cy="115" r="2.5"/>
        <circle cx="125" cy="114" r="2.5"/>
      </g>
      <rect x="10" y="10" width="138" height="24" rx="12" fill="rgba(0,0,0,0.55)"/>
      <text x="20" y="26" fill="#fff" font-size="11" font-family="sans-serif" font-weight="600">🥨 Spätzle maison</text>
    </svg>
  `,
  pizza: `
    <svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgPizza" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2b1e1a"/>
          <stop offset="100%" stop-color="#140d0b"/>
        </linearGradient>
      </defs>
      <rect width="320" height="190" fill="url(#bgPizza)"/>
      <!-- Planche bois -->
      <circle cx="160" cy="102" r="76" fill="#d9a05b" stroke="#b37432" stroke-width="6"/>
      <!-- Sauce tomate -->
      <circle cx="160" cy="102" r="62" fill="#d63a2f"/>
      <!-- Mozza / Burrata -->
      <circle cx="160" cy="102" r="18" fill="#fffdf7"/>
      <circle cx="132" cy="84" r="11" fill="#fffdf7"/>
      <circle cx="188" cy="88" r="10" fill="#fffdf7"/>
      <circle cx="136" cy="124" r="11" fill="#fffdf7"/>
      <circle cx="186" cy="122" r="12" fill="#fffdf7"/>
      <!-- Basilic -->
      <ellipse cx="152" cy="96" rx="8" ry="4" fill="#3c9142" transform="rotate(-30 152 96)"/>
      <ellipse cx="170" cy="110" rx="8" ry="4" fill="#3c9142" transform="rotate(25 170 110)"/>
      <ellipse cx="145" cy="114" rx="7" ry="3.5" fill="#3c9142" transform="rotate(15 145 114)"/>
      <!-- Découpe parts -->
      <line x1="160" y1="30" x2="160" y2="174" stroke="rgba(90,30,10,0.25)" stroke-width="1.5"/>
      <line x1="88" y1="102" x2="232" y2="102" stroke="rgba(90,30,10,0.25)" stroke-width="1.5"/>
      <rect x="10" y="10" width="146" height="24" rx="12" fill="rgba(0,0,0,0.55)"/>
      <text x="20" y="26" fill="#fff" font-size="11" font-family="sans-serif" font-weight="600">🍕 Napolitaine burrata</text>
    </svg>
  `
};

// Scénario de la conversation
const CONVERSATION = [
  { type: "pill", text: "AUJOURD'HUI" },
  {
    type: "system",
    text: "🔒 Les messages et les moqueries envers Fred sont chiffrés de bout en bout."
  },
  {
    sender: "seb",
    name: "Seb",
    side: "in",
    time: "19:42",
    text: "Bon les gars on est bien arrivés au resto ! Y'a une table en terrasse au soleil 😍"
  },
  {
    sender: "charlotte",
    name: "Charlotte",
    side: "in",
    time: "19:43",
    text: "Fred t'es où ?? T'avais dit « je finis un truc et j'arrive » à 18h30 mdrr"
  },
  {
    sender: "seb",
    name: "Seb",
    side: "in",
    time: "19:45",
    text: "Laisse tomber Charlotte, il est encore en train de vibecoder dans son noir là 🤖"
  },
  {
    sender: "charlotte",
    name: "Charlotte",
    side: "in",
    time: "19:46",
    quote: { author: "Seb", text: "il est encore en train de vibecoder dans son noir là 🤖" },
    text: "Ptdrrr il tape « fais-moi une app incroyable stp » et il regarde les tokens défiler pendant que nous on vit notre meilleure vie",
    reaction: "💀 2"
  },
  {
    sender: "seb",
    name: "Seb",
    side: "in",
    time: "19:54",
    media: "spatzle",
    text: "Tiens Fred, pendant que tu demandes à ton IA pourquoi y'a une erreur à la ligne 42, moi j'attaque mes spätzle gratinés au fromage et lardons 🥨🧀🔥",
    reaction: "🤤"
  },
  {
    sender: "charlotte",
    name: "Charlotte",
    side: "in",
    time: "19:56",
    media: "pizza",
    text: "Et moi ma pizza napolitaine burrata qui sort du feu de bois 🍕✨ Zéro bug, 100% vraie vie.",
    reaction: "❤️ 2"
  },
  {
    sender: "seb",
    name: "Seb",
    side: "in",
    time: "19:58",
    text: "Attends il va nous répondre « je peux pas, mon agent est en train de refactorer le backend » 😭"
  },
  {
    sender: "charlotte",
    name: "Charlotte",
    side: "in",
    time: "20:01",
    text: "Ou « encore 2 prompts et j'ai fini le MVP »... ça fait 3 heures qu'il dit ça 😂"
  },
  {
    sender: "seb",
    name: "Seb",
    side: "in",
    time: "20:06",
    text: "En vrai les spätzle sont tellement bons que j'ai presque pitié de lui... presque. Bon app' Charlotte ! 🥨🍻"
  },
  {
    sender: "charlotte",
    name: "Charlotte",
    side: "in",
    time: "20:14",
    text: "Santé Seb ! 🍕🥂 Pendant ce temps Fred dit « fix this bug pls » pour la 19e fois de la soirée 💀"
  }
];

const FRED_EXCUSES = [
  "Attendez j'arrive, il me reste juste un prompt et ça compile !",
  "C'est pas ma faute, l'agent a cassé le CSS en voulant centrer une div...",
  "Je vibecode un truc révolutionnaire là, gardez-moi une part de pizza !",
  "Encore 5 minutes, je passe juste en mode full-auto sur le terminal 🤖"
];

const ROAST_REPLIES = [
  {
    sender: "seb",
    name: "Seb",
    text: "Mdrrr il parle encore de prompts alors que je suis déjà au deuxième plat de spätzle 🥨😂"
  },
  {
    sender: "charlotte",
    name: "Charlotte",
    text: "Fred lâche le clavier 5 minutes, la croûte de ma pizza refroidit pas pour toi 🍕💀"
  },
  {
    sender: "seb",
    name: "Seb",
    text: "« Juste un dernier prompt » — célèbres dernières paroles avant 2h du matin 😭"
  },
  {
    sender: "charlotte",
    name: "Charlotte",
    text: "Demande à ton IA de te générer des spätzle et une pizza en ASCII pendant qu'on trinque 🥂✨"
  }
];

let excuseIdx = 0;
let roastIdx = 0;

// ==================== LOCK LOGIC ====================
function unlockApp() {
  lockScreen.classList.add("hidden");
  appEl.classList.remove("hidden");
  renderAllMessages();
}

function lockApp() {
  stopReplay();
  passwordInput.value = "";
  lockError.textContent = "";
  appEl.classList.add("hidden");
  lockScreen.classList.remove("hidden");
  passwordInput.focus();
}

lockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = passwordInput.value.trim();

  if (entered === PASSWORD_SECRET) {
    lockError.textContent = "";
    unlockApp();
  } else {
    lockError.textContent = "Mot de passe incorrect. Indice : celui qui vibecode au lieu de manger.";
    lockCard.classList.remove("shake");
    void lockCard.offsetWidth; // relance l'animation
    lockCard.classList.add("shake");
    passwordInput.select();
  }
});

togglePasswordBtn.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePasswordBtn.textContent = isPassword ? "🙈" : "👁️";
});

lockBtn.addEventListener("click", lockApp);
mobileLockBtn.addEventListener("click", lockApp);

// ==================== THEME TOGGLE ====================
function toggleTheme() {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggleBtn.textContent = isDark ? "☀️" : "🌙";
  mobileThemeBtn.textContent = isDark ? "☀️" : "🌙";
}

themeToggleBtn.addEventListener("click", toggleTheme);
mobileThemeBtn.addEventListener("click", toggleTheme);

// ==================== MESSAGE RENDERING ====================
function createMessageElement(item, isFirstInGroup) {
  if (item.type === "pill") {
    const el = document.createElement("div");
    el.className = "date-pill";
    el.textContent = item.text;
    return el;
  }

  if (item.type === "system") {
    const el = document.createElement("div");
    el.className = "system-pill encrypted";
    el.textContent = item.text;
    return el;
  }

  const row = document.createElement("div");
  row.className = `msg-row ${item.side}${isFirstInGroup ? " first-in-group" : ""}${item.reaction ? " has-reaction" : ""}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";

  if (item.side === "in" && isFirstInGroup) {
    const senderEl = document.createElement("div");
    senderEl.className = `sender-name sender-${item.sender}`;
    senderEl.textContent = item.name;
    bubble.appendChild(senderEl);
  }

  if (item.quote) {
    const quoteBox = document.createElement("div");
    quoteBox.className = "quote-box";

    const quoteAuthor = document.createElement("div");
    quoteAuthor.className = "quote-author";
    quoteAuthor.textContent = item.quote.author;

    const quoteText = document.createElement("div");
    quoteText.className = "quote-text";
    quoteText.textContent = item.quote.text;

    quoteBox.append(quoteAuthor, quoteText);
    bubble.appendChild(quoteBox);
  }

  if (item.media && MEDIA_SVGS[item.media]) {
    const mediaCard = document.createElement("div");
    mediaCard.className = "media-card";
    mediaCard.innerHTML = MEDIA_SVGS[item.media];
    bubble.appendChild(mediaCard);
  }

  const textSpan = document.createElement("span");
  textSpan.className = "msg-text";
  textSpan.textContent = item.text;
  bubble.appendChild(textSpan);

  const meta = document.createElement("span");
  meta.className = "msg-meta";
  meta.innerHTML = `<span>${item.time}</span>${item.side === "out" ? '<span class="checks" aria-label="Lu">✓✓</span>' : ""}`;
  bubble.appendChild(meta);

  if (item.reaction) {
    const reaction = document.createElement("div");
    reaction.className = "reaction-pill";
    reaction.textContent = item.reaction;
    bubble.appendChild(reaction);
  }

  row.appendChild(bubble);
  return row;
}

function scrollToBottom() {
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function renderAllMessages() {
  stopReplay();
  messagesContainer.innerHTML = "";
  let prevSender = null;

  CONVERSATION.forEach((item) => {
    const isFirst = item.sender ? item.sender !== prevSender : true;
    prevSender = item.sender || null;
    messagesContainer.appendChild(createMessageElement(item, isFirst));
  });

  scrollToBottom();
}

// ==================== LIVE REPLAY MODE ====================
function stopReplay() {
  isReplaying = false;
  replayTimeouts.forEach((id) => clearTimeout(id));
  replayTimeouts = [];
  replayBtn.textContent = "▶ Rejouer";
  typingStatus.textContent = "Seb, Charlotte, Fred (en train de vibecoder)";
  typingStatus.classList.remove("typing");
  const existingTyping = messagesContainer.querySelector(".typing-bubble");
  if (existingTyping) existingTyping.remove();
}

function startReplay() {
  if (isReplaying) {
    renderAllMessages();
    return;
  }

  stopReplay();
  isReplaying = true;
  replayBtn.textContent = "⏹ Tout afficher";
  messagesContainer.innerHTML = "";

  let delay = 200;
  let prevSender = null;

  CONVERSATION.forEach((item, index) => {
    if (item.type === "pill" || item.type === "system") {
      const t = setTimeout(() => {
        messagesContainer.appendChild(createMessageElement(item, true));
        scrollToBottom();
      }, delay);
      replayTimeouts.push(t);
      delay += 400;
      prevSender = null;
      return;
    }

    const typingDelay = 950;
    const isFirst = item.sender !== prevSender;
    prevSender = item.sender;

    // Affiche l'indicateur de frappe
    const tType = setTimeout(() => {
      typingStatus.textContent = `${item.name} est en train d'écrire...`;
      typingStatus.classList.add("typing");

      const oldTyping = messagesContainer.querySelector(".typing-bubble");
      if (oldTyping) oldTyping.remove();

      const typingEl = document.createElement("div");
      typingEl.className = "typing-bubble";
      typingEl.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
      messagesContainer.appendChild(typingEl);
      scrollToBottom();
    }, delay);
    replayTimeouts.push(tType);

    delay += typingDelay;

    // Affiche le message
    const tMsg = setTimeout(() => {
      const oldTyping = messagesContainer.querySelector(".typing-bubble");
      if (oldTyping) oldTyping.remove();

      messagesContainer.appendChild(createMessageElement(item, isFirst));
      scrollToBottom();

      if (index === CONVERSATION.length - 1) {
        isReplaying = false;
        replayBtn.textContent = "▶ Rejouer";
        typingStatus.textContent = "Seb, Charlotte, Fred (en train de vibecoder)";
        typingStatus.classList.remove("typing");
      }
    }, delay);
    replayTimeouts.push(tMsg);

    delay += 450;
  });
}

replayBtn.addEventListener("click", startReplay);

// ==================== INTERACTIVE COMPOSER (FRED) ====================
function getCurrentTime() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function sendFredMessage(text) {
  const cleanText = text.trim();
  if (!cleanText) return;

  if (isReplaying) {
    renderAllMessages();
  }

  const fredMsg = {
    sender: "fred",
    name: "Fred",
    side: "out",
    time: getCurrentTime(),
    text: cleanText
  };

  messagesContainer.appendChild(createMessageElement(fredMsg, true));
  scrollToBottom();

  // Réponse automatique de Seb ou Charlotte
  const reply = ROAST_REPLIES[roastIdx % ROAST_REPLIES.length];
  roastIdx += 1;

  typingStatus.textContent = `${reply.name} est en train d'écrire...`;
  typingStatus.classList.add("typing");

  setTimeout(() => {
    typingStatus.textContent = "Seb, Charlotte, Fred (en train de vibecoder)";
    typingStatus.classList.remove("typing");
    messagesContainer.appendChild(
      createMessageElement(
        {
          sender: reply.sender,
          name: reply.name,
          side: "in",
          time: getCurrentTime(),
          text: reply.text
        },
        true
      )
    );
    scrollToBottom();
  }, 950);
}

composerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sendFredMessage(composerInput.value);
  composerInput.value = "";
});

quickExcuseBtn.addEventListener("click", () => {
  const excuse = FRED_EXCUSES[excuseIdx % FRED_EXCUSES.length];
  excuseIdx += 1;
  composerInput.value = excuse;
  composerInput.focus();
});

// ==================== SEARCH FILTER ====================
chatSearch.addEventListener("input", () => {
  const q = chatSearch.value.trim().toLowerCase();
  document.querySelectorAll(".chat-item").forEach((item) => {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(q) ? "flex" : "none";
  });
});
