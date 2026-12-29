(() => {
  const EXPECTED_PASSWORD = 'spatzle';
  const STORAGE_KEY = 'seb_qg_unlocked';

  // Éléments DOM — Verrouillage
  const lockScreen = document.getElementById('lock-screen');
  const lockCard = lockScreen.querySelector('.lock-card');
  const lockForm = document.getElementById('lock-form');
  const passwordInput = document.getElementById('password-input');
  const togglePasswordBtn = document.getElementById('toggle-password');
  const lockError = document.getElementById('lock-error');

  // Éléments DOM — Application
  const appEl = document.getElementById('app');
  const sidebar = document.getElementById('sidebar');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const openSidebarBtn = document.getElementById('open-sidebar');
  const closeSidebarBtn = document.getElementById('close-sidebar');
  const topicListEl = document.getElementById('topic-list');
  const newChatBtn = document.getElementById('new-chat-btn');
  const lockAppBtn = document.getElementById('lock-app-btn');

  const messagesEl = document.getElementById('messages');
  const quickSuggestionsEl = document.getElementById('quick-suggestions');
  const chatForm = document.getElementById('chat-form');
  const userInput = document.getElementById('user-input');
  const sendBtn = document.getElementById('send-btn');
  const typingHeaderStatus = document.getElementById('typing-header-status');

  const brain = new window.SebBrain();
  let isTyping = false;

  // ===== Gestion du mot de passe =====
  function unlockApp() {
    sessionStorage.setItem(STORAGE_KEY, '1');
    lockScreen.classList.add('hidden');
    appEl.classList.remove('hidden');
    lockError.textContent = '';
    passwordInput.value = '';
    if (messagesEl.children.length === 0) {
      startConversation();
    }
    userInput.focus();
  }

  function lockApp() {
    sessionStorage.removeItem(STORAGE_KEY);
    appEl.classList.add('hidden');
    lockScreen.classList.remove('hidden');
    closeMobileSidebar();
    passwordInput.focus();
  }

  if (sessionStorage.getItem(STORAGE_KEY) === '1') {
    unlockApp();
  }

  togglePasswordBtn.addEventListener('click', () => {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    passwordInput.focus();
  });

  lockForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const entered = passwordInput.value.trim();
    if (entered === EXPECTED_PASSWORD) {
      unlockApp();
    } else {
      lockError.textContent = 'Mot de passe incorrect. Indice : spécialité alsacienne.';
      lockCard.classList.remove('shake');
      void lockCard.offsetWidth; // force reflow pour rejouer l'animation
      lockCard.classList.add('shake');
      passwordInput.select();
    }
  });

  lockAppBtn.addEventListener('click', lockApp);

  // ===== Sidebar mobile =====
  function openMobileSidebar() {
    sidebar.classList.add('open');
    sidebarBackdrop.classList.remove('hidden');
  }

  function closeMobileSidebar() {
    sidebar.classList.remove('open');
    sidebarBackdrop.classList.add('hidden');
  }

  openSidebarBtn.addEventListener('click', openMobileSidebar);
  closeSidebarBtn.addEventListener('click', closeMobileSidebar);
  sidebarBackdrop.addEventListener('click', closeMobileSidebar);

  // ===== Initialisation des thèmes & suggestions =====
  function renderTopics() {
    topicListEl.innerHTML = '';
    window.SEB_TOPICS.forEach((topic) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'topic-btn';
      btn.innerHTML = `<span class="topic-emoji">${topic.emoji}</span><span>${topic.label}</span>`;
      btn.addEventListener('click', () => {
        closeMobileSidebar();
        sendUserMessage(topic.prompt);
      });
      topicListEl.appendChild(btn);
    });
  }

  function renderQuickSuggestions() {
    quickSuggestionsEl.innerHTML = '';
    window.QUICK_SUGGESTIONS.forEach((text) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'suggestion-chip';
      chip.textContent = text;
      chip.addEventListener('click', () => sendUserMessage(text));
      quickSuggestionsEl.appendChild(chip);
    });
  }

  // ===== Rendu des messages =====
  function formatTime() {
    return new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  }

  function appendMessage(sender, text) {
    const row = document.createElement('div');
    row.className = `msg-row ${sender}`;

    if (sender === 'seb') {
      const avatar = document.createElement('div');
      avatar.className = 'msg-avatar';
      avatar.textContent = 'S';
      row.appendChild(avatar);
    }

    const wrap = document.createElement('div');
    wrap.className = 'msg-content-wrap';

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.textContent = text;
    wrap.appendChild(bubble);

    const actions = document.createElement('div');
    actions.className = 'msg-actions';

    const time = document.createElement('span');
    time.className = 'msg-time';
    time.textContent = formatTime();
    actions.appendChild(time);

    if (sender === 'seb') {
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'copy-btn';
      copyBtn.textContent = 'Copier la réponse';
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(text);
          copyBtn.textContent = 'Copié !';
          copyBtn.classList.add('copied');
          setTimeout(() => {
            copyBtn.textContent = 'Copier la réponse';
            copyBtn.classList.remove('copied');
          }, 1800);
        } catch {
          copyBtn.textContent = 'Erreur copie';
        }
      });
      actions.appendChild(copyBtn);
    }

    wrap.appendChild(actions);
    row.appendChild(wrap);
    messagesEl.appendChild(row);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showTypingIndicator() {
    const row = document.createElement('div');
    row.className = 'msg-row seb';
    row.id = 'typing-row';

    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = 'S';

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';

    row.appendChild(avatar);
    row.appendChild(bubble);
    messagesEl.appendChild(row);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    typingHeaderStatus.textContent = 'Est en train d’écrire…';
  }

  function removeTypingIndicator() {
    const el = document.getElementById('typing-row');
    if (el) el.remove();
    typingHeaderStatus.textContent = 'En ligne • prêt à débattre';
  }

  function startConversation() {
    messagesEl.innerHTML = '';
    appendMessage(
      'seb',
      `Salut ! Moi c’est Seb.\n\nPose-moi n’importe quelle question politique — salaires, retraites, écologie, police, banques, Europe, Macron ou Poutou — et je te réponds comme je le ferais en vrai. Tu peux aussi cliquer sur un thème à gauche ou copier mes réponses si tu veux les réutiliser.`
    );
  }

  function sendUserMessage(text) {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    appendMessage('user', trimmed);
    userInput.value = '';
    userInput.style.height = 'auto';

    isTyping = true;
    sendBtn.disabled = true;
    showTypingIndicator();

    const replyText = brain.reply(trimmed);
    const delay = Math.min(1300, Math.max(450, replyText.length * 4));

    setTimeout(() => {
      removeTypingIndicator();
      appendMessage('seb', replyText);
      isTyping = false;
      sendBtn.disabled = false;
      userInput.focus();
    }, delay);
  }

  // ===== Événements du formulaire de chat =====
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    sendUserMessage(userInput.value);
  });

  userInput.addEventListener('input', () => {
    userInput.style.height = 'auto';
    userInput.style.height = `${Math.min(userInput.scrollHeight, 140)}px`;
  });

  userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendUserMessage(userInput.value);
    }
  });

  newChatBtn.addEventListener('click', () => {
    closeMobileSidebar();
    startConversation();
  });

  renderTopics();
  renderQuickSuggestions();
})();
