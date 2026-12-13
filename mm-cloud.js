/* Money Mind - login + protected cloud sync.
   Edition comes from data-edition on the <script> tag: "multi" (every user has private books)
   or "company" (one shared workspace for one company's staff). */
(function () {
  const ED = document.currentScript.dataset.edition === 'company' ? 'company' : 'multi';
  firebase.initializeApp({
    apiKey: "AIzaSyCeQW8OooP6MjjOg6JLqBplJr_pCaamn58",
    authDomain: "money-mind-claude.firebaseapp.com",
    databaseURL: "https://money-mind-claude-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "money-mind-claude",
    storageBucket: "money-mind-claude.firebasestorage.app",
    messagingSenderId: "544318277699",
    appId: "1:544318277699:web:02e81c403d812be3172cf6"
  });
  const db = firebase.database();
  const isDash = typeof renderLiveDashboard === 'function';
  const auth = isDash ? null : firebase.auth();
  const $ = id => document.getElementById(id);
  const arr = v => Array.isArray(v) ? v : (v && typeof v === 'object' ? Object.values(v) : []);
  const me = Math.random().toString(36).slice(2);
  const newCode = () => [...crypto.getRandomValues(new Uint8Array(10))].map(b => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
  let ref = null, pushTimer = null, note = '';

  // TEMPORARY on-screen log (grey text, bottom-left) to see exactly what happens at sign-up. Survives reloads.
  const dbg = t => {
    try {
      const L = ((sessionStorage.getItem('mm_dbg') || '') + new Date().toLocaleTimeString() + ' ' + t + '\n').split('\n').slice(-10).join('\n');
      sessionStorage.setItem('mm_dbg', L);
      let d = $('mm-dbg');
      if (!d) { d = document.createElement('pre'); d.id = 'mm-dbg'; d.style.cssText = 'position:fixed;left:6px;bottom:6px;z-index:200;font:10px monospace;color:#94a3b8;max-width:95vw;white-space:pre-wrap;pointer-events:none'; document.body.appendChild(d); }
      d.textContent = L;
    } catch (e) {}
  };
  window.addEventListener('error', e => dbg('error: ' + e.message));
  window.addEventListener('unhandledrejection', e => dbg('promise: ' + ((e.reason && (e.reason.code || e.reason.message)) || e.reason)));
  window.addEventListener('pagehide', () => dbg('page unloading'));

  window.onload = null; // the old start-up ran before login; start-up now happens after login
  // Public dashboard link (no login): random token + the QR's 30-minute window, mirrored to shared/<token>.
  let token = '', tokenExp = 0, tokenTimer = null;
  const payload = () => ({ businessType, companyInfo, accounts, entries, updatedAt: Date.now(), by: me });
  const mirror = () => (token && Date.now() < tokenExp)
    ? db.ref('shared/' + token).set({ ...payload(), owner: auth.currentUser.uid, expiresAt: tokenExp }).catch(() => {})
    : Promise.resolve();
  if (typeof encodeQrSnapshot === 'function') window.encodeQrSnapshot = async () => {
    if (!token || Date.now() >= tokenExp) token = Array.from(crypto.getRandomValues(new Uint8Array(24)), b => (b % 36).toString(36)).join('');
    tokenExp = qrExpiresAt;
    const t = token;
    clearTimeout(tokenTimer);
    tokenTimer = setTimeout(() => db.ref('shared/' + t).remove().catch(() => {}), Math.max(0, tokenExp - Date.now()) + 1000);
    await mirror();
    return t;
  };

  const inp = 'w-full border border-slate-300 rounded-xl px-3 py-2 text-sm';
  const btn = 'w-full rounded-xl py-2 text-sm font-extrabold ';
  function view(html) {
    let o = $('mm-auth');
    if (!o) {
      o = document.createElement('div');
      o.id = 'mm-auth';
      o.className = 'fixed inset-0 z-[100] bg-slate-900 flex items-center justify-center p-4 overflow-auto';
      document.body.appendChild(o);
    }
    o.style.display = 'flex';
    o.innerHTML = html;
  }

  function login() {
    const co = ED === 'company';
    view(`<form id="mm-f" class="bg-white rounded-2xl p-6 w-full max-w-sm space-y-3 shadow-2xl">
      <h2 class="text-xl font-extrabold text-slate-900">Money Mind</h2>
      <p class="text-xs text-slate-500">${co ? 'Company workspace - staff login only' : 'Sign in to your private books'}</p>
      <input id="mm-e" type="email" required autocomplete="email" placeholder="Email" class="${inp}">
      <input id="mm-p" type="password" required minlength="6" autocomplete="current-password" placeholder="Password (min 6 characters)" class="${inp}">
      ${co ? `<input id="mm-c" placeholder="Invite code (new staff only)" class="${inp}">` : ''}
      <div id="mm-m" class="text-xs font-bold text-rose-600"></div>
      <button class="${btn}bg-indigo-600 text-white">Sign in</button>
      <button type="button" id="mm-s" class="${btn}bg-slate-100 text-slate-800">Create account</button>
      <button type="button" id="mm-r" class="text-xs text-indigo-600 font-bold">Forgot password?</button>
    </form>`);
    $('mm-m').textContent = note; note = '';
    const creds = () => { if (co) sessionStorage.setItem('mm_code', $('mm-c').value.trim()); return [$('mm-e').value.trim(), $('mm-p').value]; };
    const fail = e => {
      $('mm-m').className = 'text-xs font-bold text-rose-600';
      $('mm-m').textContent = ({
        'auth/invalid-credential': 'Wrong email or password.', 'auth/user-not-found': 'Wrong email or password.',
        'auth/wrong-password': 'Wrong email or password.', 'auth/email-already-in-use': 'This email already has an account - sign in instead.',
        'auth/weak-password': 'Password must be at least 6 characters.', 'auth/too-many-requests': 'Too many attempts - try again later.'
      })[e.code] || e.message;
    };
    $('mm-f').onsubmit = ev => { ev.preventDefault(); auth.signInWithEmailAndPassword(...creds()).catch(fail); };
    $('mm-s').onclick = () => { if ($('mm-f').reportValidity()) auth.createUserWithEmailAndPassword(...creds()).catch(fail); };
    $('mm-r').onclick = () => {
      const e = $('mm-e').value.trim();
      if (!e) { $('mm-m').textContent = 'Type your email first.'; return; }
      auth.sendPasswordResetEmail(e).then(() => { $('mm-m').className = 'text-xs font-bold text-emerald-600'; $('mm-m').textContent = 'Reset link sent - check your email.'; }, fail);
    };
  }

  const wipe = () => { try { Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k)); } catch (e) {} };

  function bar(u, role) {
    const b = document.createElement('div');
    b.className = 'fixed bottom-3 right-3 z-50 no-print bg-slate-900/90 text-white text-xs rounded-full pl-3 pr-1 py-1 flex items-center gap-2 shadow-lg';
    b.innerHTML = '<span></span><button id="mm-code" class="font-mono hidden bg-amber-500/90 rounded-full px-2 py-0.5" title="Click for a new invite code"></button><button id="mm-out" class="bg-white/20 hover:bg-white/30 rounded-full px-3 py-1 font-bold">Log out</button>';
    b.firstChild.textContent = u.email + (role ? ' \u00b7 ' + role : '');
    document.body.appendChild(b);
    $('mm-out').onclick = async () => { wipe(); await auth.signOut(); location.reload(); };
    if (role === 'admin') {
      const c = $('mm-code');
      c.classList.remove('hidden');
      db.ref('company/inviteCode').on('value', s => { c.textContent = 'Invite: ' + (s.val() || '...'); });
      c.onclick = () => { if (confirm('Generate a new invite code? The old one stops working.')) db.ref('company/inviteCode').set(newCode()); };
    }
  }

  // Company edition: first account to register becomes admin; everyone else needs the admin's invite code.
  async function join(u) {
    const mem = db.ref('company/members/' + u.uid), adm = db.ref('company/admin');
    const m = (await mem.once('value')).val();
    if (m) return m.role;
    const isAdmin = async () => { try { return (await adm.once('value')).val() === u.uid; } catch (e) { return false; } };
    if (!(await isAdmin())) { try { await adm.set(u.uid); } catch (e) {} }
    if (await isAdmin()) {
      await mem.set({ role: 'admin', email: u.email, at: Date.now() });
      const ic = db.ref('company/inviteCode');
      if (!(await ic.once('value')).exists()) await ic.set(newCode());
      return 'admin';
    }
    const c = (sessionStorage.getItem('mm_code') || '').trim().toUpperCase();
    if (!c) throw new Error('This workspace is invite-only. Ask your admin for the invite code, then create your account with it.');
    try { await mem.set({ role: 'member', email: u.email, code: c, at: Date.now() }); }
    catch (e) { throw new Error('Invalid invite code.'); }
    return 'member';
  }

  function adopt(d) {
    if (d.businessType && BUSINESS_TEMPLATES[d.businessType]) businessType = d.businessType;
    if (d.companyInfo) companyInfo = d.companyInfo;
    accounts = arr(d.accounts);
    entries = arr(d.entries).map(en => ({
      id: en.id || '', date: en.date || '', description: en.description || '',
      lines: arr(en.lines).map(l => ({ accountCode: l.accountCode, debit: Number(l.debit) || 0, credit: Number(l.credit) || 0, note: l.note || '' }))
    }));
  }

  window.pushToCloud = function () {
    if (!ref || isDash) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      ref.set({ businessType, companyInfo, accounts, entries, updatedAt: Date.now(), by: me })
        .then(mirror).catch(e => showToast('Cloud save failed: ' + e.message, 'error'));
    }, 400);
  };

  async function enter(u) {
    const role = ED === 'company' ? await join(u) : '';
    sessionStorage.removeItem('mm_code');
    ref = db.ref(ED === 'company' ? 'company/data' : 'users/' + u.uid + '/data');
    bar(u, role);

    if (isDash) { // read-only live view of the signed-in user's own books
      ref.on('value', s => {
        const d = s.val();
        if (d) { adopt(d); applyCompanyInfoToUI(); }
        renderLiveDashboard();
      });
      $('mm-auth').style.display = 'none';
      return;
    }

    // Local cache is separated per user so nobody sees another user's books on a shared computer.
    const orig = { ...STORAGE_KEYS };
    Object.keys(STORAGE_KEYS).forEach(k => { STORAGE_KEYS[k] += '@' + u.uid; });
    const snap = (await ref.once('value')).val();
    if (!snap && ED === 'multi' && localStorage.getItem(orig.ENTRIES) && confirm('Import the books already saved in this browser into your new account?')) {
      Object.keys(orig).forEach(k => { const v = localStorage.getItem(orig[k]); if (v !== null) localStorage.setItem(STORAGE_KEYS[k], v); });
    }
    loadSystemData();
    if (snap) adopt(snap);
    else if (!localStorage.getItem(STORAGE_KEYS.ENTRIES)) entries = []; // fresh account: standard chart of accounts, no demo entries
    applyCompanyInfoToUI();
    updateBusinessTemplateButtons();
    $('entry-date').valueAsDate = new Date();
    initJournalFormLines();
    refreshAllViews();
    $('qr-url-input').value = getDefaultDashboardUrl();
    applyReadOnlyDashboardMode();
    if (!snap) saveSystemData();

    let first = true; // live updates from the same account on another device, or from colleagues
    ref.on('value', s => {
      const d = s.val();
      if (first) { first = false; return; }
      if (!d || d.by === me) return;
      adopt(d);
      applyCompanyInfoToUI();
      updateBusinessTemplateButtons();
      refreshAllViews();
      showToast('Updated from another device.', 'info');
      mirror();
    });
    $('mm-auth').style.display = 'none';
  }

  function dash() { // public read-only view: only the link's token is needed, no login
    const tok = (new URLSearchParams(location.hash.slice(1)).get('d') || '').replace(/[^a-z0-9]/g, '');
    const r = db.ref('shared/' + tok);
    let timer = null;
    const lock = () => { r.off(); clearInterval(timer); lockDashboard(); };
    if (!tok) return lock();
    r.on('value', s => {
      const d = s.val();
      if (!d || Date.now() > d.expiresAt) return lock();
      clearInterval(timer);
      timer = setInterval(() => { if (Date.now() > d.expiresAt) lock(); }, 1000);
      adopt(d); applyCompanyInfoToUI(); renderLiveDashboard();
    }, lock);
  }
  if (isDash) return dash();
  // Email verification: nobody gets in (or reaches the database) until the mailbox is confirmed.
  function verifyView(u) {
    view(`<div class="bg-white rounded-2xl p-6 w-full max-w-sm space-y-3 shadow-2xl">
      <h2 class="text-xl font-extrabold text-slate-900">Verify your email</h2>
      <p class="text-sm text-slate-600">We sent a verification link to <b id="mm-ve"></b>. Open it (check Spam too), then come back here.</p>
      <div id="mm-m" class="text-xs font-bold text-rose-600"></div>
      <button id="mm-vd" class="${btn}bg-indigo-600 text-white">I verified my email</button>
      <button id="mm-vr" class="${btn}bg-slate-100 text-slate-800">Resend email</button>
      <button id="mm-vo" class="text-xs text-indigo-600 font-bold">Use a different account</button>
    </div>`);
    $('mm-ve').textContent = u.email;
    let wait = 0;
    const say = (t, ok) => { $('mm-m').className = 'text-xs font-bold ' + (ok ? 'text-emerald-600' : 'text-rose-600'); $('mm-m').textContent = t; };
    $('mm-vd').onclick = async () => {
      try { await u.reload(); await u.getIdToken(true); } catch (e) { return say(e.message); }
      if (u.emailVerified) go(u); else say('Not verified yet - open the link in the email first.');
    };
    const key = 'mm_vs_' + u.uid;
    const recent = () => Date.now() - Number(sessionStorage.getItem(key) || 0) < 60000;
    const send = () => {
      sessionStorage.setItem(key, String(Date.now()));
      say('Sending...', true); dbg('sending verification email to ' + u.email);
      u.sendEmailVerification().then(
        () => dbg('Firebase accepted the email for ' + u.email) || say('Email sent to ' + u.email + '. Check Inbox and Spam - Outlook/Hotmail can take several minutes or block it.', true),
        e => { dbg('send failed: ' + (e.code || e.message)); say('Could not send (' + (e.code || e.message) + ').'); });
    };
    $('mm-vr').onclick = () => (recent() ? say('Please wait a minute before resending.') : send());
    if (recent()) say('A link was just sent - check Inbox and Spam.', true); else send();
    $('mm-vo').onclick = () => auth.signOut();
  }
  async function go(u) {
    if (!u.emailVerified) { try { await u.reload(); await u.getIdToken(true); } catch (e) {} }
    if (!u.emailVerified) return verifyView(u);
    view('<div class="text-white font-bold">Loading your books...</div>');
    try { await enter(u); } catch (e) { dbg('enter failed: ' + (e.code || e.message)); note = e.message || 'Access denied.'; await auth.signOut(); }
  }
  const so = auth.signOut.bind(auth);
  auth.signOut = () => { dbg('signOut called from: ' + String(new Error().stack).split('\n').slice(2, 4).join(' | ')); return so(); };
  auth.onAuthStateChanged(u => { dbg('auth: ' + (u ? u.email + ' verified=' + u.emailVerified : 'signed out')); if (u) go(u); else login(); });
})();
