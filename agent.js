/* Shrikar's Assistant — portfolio chat drawer. */
(function () {
    'use strict';
    var assetBase = new URL('.', document.currentScript.src);
    var messages = [];
    var busy = false;
    var opened = false;
    var language = 'en';
    var recognition = null;
    var speakingButton = null;
    var starters = [
        'Tell me about CyberGuard X',
        'What are his AI/ML skills?',
        'Show IEEE publications',
        'How can I contact Shrikar?'
    ];
    var launcher = document.createElement('button');
    launcher.className = 'agent-launcher';
    launcher.setAttribute('aria-label', "Chat with Shrikar's Assistant");
    launcher.innerHTML =
        '<span class="agent-face" aria-hidden="true">' +
            '<img src="' + new URL('favicon.svg', assetBase).href + '" alt="" class="agent-face-img">' +
            '<span class="agent-online"></span>' +
        '</span>' +
        '<span class="agent-launcher-label">Ask Shrikar\'s Assistant</span>';

    var panel = document.createElement('div');
    panel.className = 'agent-panel';
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-label', "Chat with Shrikar's Assistant");
    panel.innerHTML =
        '<div class="agent-head">' +
            '<span class="agent-face agent-face-lg" aria-hidden="true">' +
                '<span class="agent-svg-slot"><img src="' + new URL('favicon.svg', assetBase).href + '" alt="" class="agent-face-img" id="agentAvatar"></span>' +
                '<span class="agent-online"></span>' +
            '</span>' +
            '<div class="agent-head-text">' +
                '<div class="agent-name">Shrikar\'s Assistant</div>' +
                '<div class="agent-sub">' + 'Portfolio assistant · ' + '<a href="mailto:shrikarbende@gmail.com">' + 'Email Shrikar' + '</a></div>' +
            '</div>' +
            '<button class="agent-close" aria-label="Close chat">&times;</button>' +
        '</div>' +
        '<div class="agent-msgs" aria-live="polite"></div>' +
        '<div class="agent-starters"></div>' +
        '<form class="agent-form">' +
            '<input class="agent-input" type="text" maxlength="1200" placeholder="' + 'Ask about Shrikar’s work…' + '" aria-label="Your question" autocomplete="off">' +
            '<button class="agent-send" type="submit" aria-label="Send message">' +
                '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="20" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>' +
            '</button>' +
        '</form>' +
        '<p class="agent-privacy"></p>';

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    var msgsEl = panel.querySelector('.agent-msgs');
    var startersEl = panel.querySelector('.agent-starters');
    var formEl = panel.querySelector('.agent-form');
    var inputEl = panel.querySelector('.agent-input');
    var sendEl = panel.querySelector('.agent-send');
    panel.querySelector('.agent-privacy').textContent = 'AI responses may contain mistakes.';
    launcher.setAttribute('aria-expanded', 'false');

    // The drawer's optional language and voice controls use browser capabilities.
    var lang = document.createElement('button');
    lang.type = 'button';
    lang.className = 'agent-lang';
    lang.textContent = 'HE';
    lang.setAttribute('aria-label', 'Switch to Hebrew');
    panel.querySelector('.agent-close').before(lang);
    lang.addEventListener('click', function () {
        language = language === 'en' ? 'he' : 'en';
        lang.textContent = language === 'en' ? 'HE' : 'EN';
        lang.setAttribute('aria-label', language === 'en' ? 'Switch to Hebrew' : 'Switch to English');
        inputEl.placeholder = language === 'en' ? 'Ask about Shrikar’s work…' : 'שאלו על העבודה של שריקר…';
        inputEl.dir = language === 'en' ? 'ltr' : 'rtl';
    });
    var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
        var mic = document.createElement('button');
        mic.type = 'button';
        mic.className = 'agent-mic';
        mic.setAttribute('aria-label', 'Speak your question');
        mic.setAttribute('aria-pressed', 'false');
        mic.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v4"/></svg>';
        formEl.prepend(mic);
        mic.addEventListener('click', function () {
            if (recognition) { recognition.stop(); return; }
            recognition = new SpeechRecognition();
            recognition.lang = language === 'he' ? 'he-IL' : 'en-IN';
            recognition.interimResults = false;
            recognition.onresult = function (e) {
                var transcript = e.results[0][0].transcript;
                inputEl.value = transcript;
                inputEl.focus();
            };
            recognition.onend = function () {
                recognition = null;
                mic.classList.remove('listening');
                mic.setAttribute('aria-pressed', 'false');
            };
            recognition.onerror = function () { mic.title = 'Speech input unavailable. You can type your question.'; };
            try {
                recognition.start();
                mic.classList.add('listening');
                mic.setAttribute('aria-pressed', 'true');
            } catch (e) { recognition = null; }
        });
    }
    function stopSpeaking() {
        var avatar = panel.querySelector('.agent-face-img');
        if (avatar) avatar.classList.remove('talking');
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        if (speakingButton) {
            speakingButton.classList.remove('speaking');
            speakingButton.textContent = 'Read aloud';
            speakingButton = null;
        }
    }
    function addSpeaker(el, text, raw) {
        if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return;
        var tools = document.createElement('div');
        tools.className = 'agent-msg-tools';
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'agent-speak';
        button.textContent = 'Read aloud';
        button.addEventListener('click', function () {
            if (speakingButton === button) { stopSpeaking(); return; }
            stopSpeaking();
            speakingButton = button;
            button.classList.add('speaking');
            button.textContent = 'Stop reading';
            var avatar = panel.querySelector('.agent-face-img');
            if (avatar) avatar.classList.add('talking');
            var parts = String(raw || text).split(/(\[\[focus:[a-z0-9-]+\]\])/);
            function finish() {
                if (avatar) avatar.classList.remove('talking');
                if (speakingButton === button) {
                    button.classList.remove('speaking');
                    button.textContent = 'Read aloud';
                    speakingButton = null;
                }
            }
            function next() {
                if (speakingButton !== button) { finish(); return; }
                while (parts.length) {
                    var part = parts.shift();
                    var focus = part.match(/^\[\[focus:([a-z0-9-]+)\]\]$/);
                    if (focus) { spotlight(focus[1]); continue; }
                    part = part.replace(/\[\[[^\]]*\]\]/g, '').trim();
                    if (!part) continue;
                    var utterance = new SpeechSynthesisUtterance(part);
                    utterance.lang = language === 'he' ? 'he-IL' : 'en-IN';
                    utterance.onend = next;
                    utterance.onerror = finish;
                    window.speechSynthesis.speak(utterance);
                    return;
                }
                finish();
            }
            next();
        });
        tools.appendChild(button);
        el.after(tools);
    }
    function spotlight(key) {
        var targets = {
            work: '#work', about: '#about', skills: '#skills', contact: '#contact',
            cv: '.hero-text', 'cyberguard-x': '[data-focus="cyberguard-x"]',
            'bail-intelligence': '[data-focus="bail-intelligence"]', echovision: '[data-focus="echovision"]'
        };
        var el = targets[key] && document.querySelector(targets[key]);
        if (!el) return;
        el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        el.classList.remove('agent-spotlight');
        void el.offsetWidth;
        el.classList.add('agent-spotlight');
        setTimeout(function () { el.classList.remove('agent-spotlight'); }, 2900);
    }

    function linkify(el, text) {
        el.textContent = '';
        var re = /[\w.+-]+@[\w.-]+\.[a-z]{2,}|https?:\/\/[^\s<>]+/gi;
        var last = 0, m;
        while ((m = re.exec(text))) {
            el.appendChild(document.createTextNode(text.slice(last, m.index)));
            var value = m[0].replace(/[.,!?]+$/, '');
            var a = document.createElement('a');
            a.textContent = value;
            a.href = value.indexOf('@') >= 0 && !/^https?:/i.test(value) ? 'mailto:' + value : value;
            if (/^https?:/i.test(value)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
            el.appendChild(a);
            last = m.index + value.length;
        }
        el.appendChild(document.createTextNode(text.slice(last)));
    }
    function addMsg(role, text) {
        var el = document.createElement('div');
        el.className = 'agent-msg ' + (role === 'user' ? 'from-user' : 'from-ai');
        el.dir = 'auto';
        el.textContent = text;
        msgsEl.appendChild(el);
        msgsEl.scrollTop = msgsEl.scrollHeight;
        return el;
    }
    starters.forEach(function (q) {
        var chip = document.createElement('button');
        chip.className = 'agent-chip';
        chip.type = 'button';
        chip.textContent = q;
        chip.addEventListener('click', function () { send(q); });
        startersEl.appendChild(chip);
    });

    function trapChatFocus(e) {
        if (panel.hidden || e.key !== 'Tab') return;
        var items = Array.from(panel.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'))
            .filter(function (el) { return el.getClientRects().length > 0; });
        if (!items.length) { e.preventDefault(); return; }
        var first = items[0], last = items[items.length - 1], active = document.activeElement;
        if (e.shiftKey && (active === first || !panel.contains(active))) {
            e.preventDefault(); last.focus();
        } else if (!e.shiftKey && (active === last || !panel.contains(active))) {
            e.preventDefault(); first.focus();
        }
    }
    function openPanel() {
        panel.hidden = false;
        if (window.ttControl) window.ttControl.attend(true);
        launcher.classList.add('panel-open');
        launcher.setAttribute('aria-expanded', 'true');
        launcher.setAttribute('tabindex', '-1');
        launcher.setAttribute('aria-hidden', 'true');
        if (!opened) {
            opened = true;
            addMsg('assistant', 'Hi! I’m Shrikar’s portfolio assistant. Ask me about his projects, skills, publications or contact details.');
        }
        inputEl.focus();
    }
    function closePanel() {
        stopSpeaking();
        if (recognition) { try { recognition.abort(); } catch (e) {} recognition = null; }
        panel.hidden = true;
        if (window.ttControl) { window.ttControl.thinking(false); window.ttControl.attend(false); }
        launcher.classList.remove('panel-open');
        launcher.setAttribute('aria-expanded', 'false');
        launcher.removeAttribute('tabindex');
        launcher.removeAttribute('aria-hidden');
        launcher.focus();
    }
    launcher.addEventListener('click', openPanel);
    panel.querySelector('.agent-close').addEventListener('click', closePanel);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !panel.hidden) { e.preventDefault(); closePanel(); }
        else trapChatFocus(e);
    });
    formEl.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = inputEl.value.trim();
        if (q) send(q);
    });

    async function send(text, retryRow) {
        if (busy) return;
        text = text.trim().slice(0, 1200);
        if (!text) return;
        busy = true;
        if (window.ttControl) window.ttControl.thinking(true);
        inputEl.value = '';
        inputEl.disabled = sendEl.disabled = true;
        startersEl.style.display = 'none';
        // A retry reuses the original bubble and removes its failure notice.
        document.querySelectorAll('.agent-retry').forEach(function (button) { button.remove(); });
        if (retryRow) retryRow.remove();
        else addMsg('user', text);
        messages.push({ role: 'user', text: text });
        if (messages.length > 20) messages.splice(0, 2);
        var typing = addMsg('assistant', '· · ·');
        typing.classList.add('thinking');
        typing.setAttribute('aria-label', 'Assistant is typing');
        var face = panel.querySelector('.agent-face-img');
        if (face) face.classList.add('thinking');
        var controller = new AbortController();
        var timeout = setTimeout(function () { controller.abort(); }, 15000);
        try {
            var response = await fetch('/api/chat', {
                method: 'POST',
                signal: controller.signal,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: messages })
            });
            if (!response.ok) throw new Error('Chat request failed');
            var data = await response.json();
            if (!data || typeof data.reply !== 'string' || !data.reply.trim()) throw new Error('Empty reply');
            typing.classList.remove('thinking');
            typing.removeAttribute('aria-label');
            var raw = data.reply.trim();
            var clean = raw.replace(/\[\[[^\]]*\]\]/g, '').trim();
            linkify(typing, clean);
            messages.push({ role: 'assistant', text: clean });
            addSpeaker(typing, clean, raw);
            if (/\[\[lead\]\]/.test(raw)) {
                var contact = document.createElement('a');
                contact.className = 'agent-chip';
                contact.href = 'mailto:shrikarbende@gmail.com';
                contact.textContent = 'Email Shrikar';
                typing.after(contact);
            }
            if (/\[\[music\]\]/.test(raw)) {
                var sound = document.getElementById('soundToggle');
                if (sound) {
                    var play = document.createElement('button');
                    play.className = 'agent-chip agent-play';
                    play.type = 'button';
                    play.textContent = 'Play / pause ambient sound';
                    play.addEventListener('click', function () { sound.click(); });
                    typing.after(play);
                }
            }

        } catch (err) {
            messages.pop();
            typing.classList.remove('thinking');
            typing.classList.add('failed');
            typing.removeAttribute('aria-label');
            typing.textContent = 'Sorry, I couldn’t connect just now. Please try again or email Shrikar at ';
            var link = document.createElement('a');
            link.href = 'mailto:shrikarbende@gmail.com';
            link.textContent = 'shrikarbende@gmail.com';
            typing.appendChild(link);
            typing.appendChild(document.createTextNode('. '));
            var retry = document.createElement('button');
            retry.type = 'button';
            retry.className = 'agent-chip agent-retry';
            retry.textContent = 'Retry';
            retry.addEventListener('click', function () { send(text, typing); });
            typing.appendChild(retry);
        } finally {
            clearTimeout(timeout);
            if (face) face.classList.remove('thinking');
            busy = false;
            if (window.ttControl) window.ttControl.thinking(false);
            inputEl.disabled = sendEl.disabled = false;
            msgsEl.scrollTop = msgsEl.scrollHeight;
            if (!panel.hidden) inputEl.focus();
        }
    }

    /* ── Attention nudges: while the chat has never been opened, the
       launcher plays a random playful animation every few seconds so
       it pulls the eye. Stops once engaged; respects reduced-motion,
       hover, and hidden tabs. ── */
    (function() {
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) return;
        var NUDGES = ['nudge-bounce', 'nudge-wiggle', 'nudge-pop', 'nudge-swing'];
        var clearTimer;
        function clearNudge() {
            launcher.classList.remove('nudging');
            NUDGES.forEach(function(n) { launcher.classList.remove(n); });
        }
        launcher.addEventListener('mouseenter', clearNudge);
        function fire() {
            if (opened || !panel.hidden || document.hidden || launcher.matches(':hover')) return;
            clearNudge();
            void launcher.offsetWidth; // restart any in-flight animation
            launcher.classList.add('nudging', NUDGES[(Math.random() * NUDGES.length) | 0]);
            clearTimeout(clearTimer);
            clearTimer = setTimeout(clearNudge, 1100);
        }
        function schedule(first) {
            var delay = first ? 3000 : (3500 + Math.random() * 3500);
            setTimeout(function() {
                fire();
                if (!opened) schedule(false);
            }, delay);
        }
        schedule(true);
    })();
})();
