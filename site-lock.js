/* =====================================================================
   CỔNG KHÓA MẬT KHẨU – TRIỂN LÃM SÁCH ẢNH & 3 TRANH THUYẾT MINH
   - Đồng bộ cùng SHA-256 hash & sessionStorage key với bao-tang-75-nam-csdt
   - Tạm khóa truy cập trực tiếp và ngăn tự phát nhạc khi chưa mở khóa
   ===================================================================== */
(function () {
  const LOCK_CFG = {
    enabled: true,
    passHashHex: 'ba997341a7c7608bd68c0b9b3ebae13de3193532917d91e174e6a8b35dcba577',
    storageKey: 'csdt_vr_unlocked_v1'
  };

  if (!LOCK_CFG.enabled) {
    window.__SITE_LOCKED__ = false;
    return;
  }

  let alreadyUnlocked = false;
  try {
    alreadyUnlocked = sessionStorage.getItem(LOCK_CFG.storageKey) === '1';
  } catch (_) { alreadyUnlocked = false; }

  if (alreadyUnlocked) {
    window.__SITE_LOCKED__ = false;
    return;
  }

  window.__SITE_LOCKED__ = true;

  function sha256Fallback(ascii) {
    const utf8 = unescape(encodeURIComponent(ascii));
    const words = [];
    for (let i = 0; i < utf8.length; i++) {
      words[i >> 2] |= (utf8.charCodeAt(i) & 0xff) << (24 - (i % 4) * 8);
    }
    const bitLen = utf8.length * 8;
    words[bitLen >> 5] |= 0x80 << (24 - (bitLen % 32));
    words[(((bitLen + 64) >> 9) << 4) + 15] = bitLen;
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    let H0 = 0x6a09e667, H1 = 0xbb67ae85, H2 = 0x3c6ef372, H3 = 0xa54ff53a;
    let H4 = 0x510e527f, H5 = 0x9b05688c, H6 = 0x1f83d9ab, H7 = 0x5be0cd19;
    const rrot = (n, x) => (x >>> n) | (x << (32 - n));
    const W = new Array(64);
    for (let i = 0; i < words.length; i += 16) {
      for (let t = 0; t < 16; t++) W[t] = words[i + t] | 0;
      for (let t = 16; t < 64; t++) {
        const s0 = rrot(7, W[t - 15]) ^ rrot(18, W[t - 15]) ^ (W[t - 15] >>> 3);
        const s1 = rrot(17, W[t - 2]) ^ rrot(19, W[t - 2]) ^ (W[t - 2] >>> 10);
        W[t] = (W[t - 16] + s0 + W[t - 7] + s1) | 0;
      }
      let a = H0, b = H1, c = H2, d = H3, e = H4, f = H5, g = H6, h = H7;
      for (let t = 0; t < 64; t++) {
        const S1 = rrot(6, e) ^ rrot(11, e) ^ rrot(25, e);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[t] + W[t]) | 0;
        const S0 = rrot(2, a) ^ rrot(13, a) ^ rrot(22, a);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H0 = (H0 + a) | 0; H1 = (H1 + b) | 0; H2 = (H2 + c) | 0; H3 = (H3 + d) | 0;
      H4 = (H4 + e) | 0; H5 = (H5 + f) | 0; H6 = (H6 + g) | 0; H7 = (H7 + h) | 0;
    }
    return [H0, H1, H2, H3, H4, H5, H6, H7].map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
  }

  async function computeSha256Hex(str) {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      try {
        const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
        return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
      } catch (_) {}
    }
    return sha256Fallback(str);
  }

  const style = document.createElement('style');
  style.textContent = `
    html.tm-site-locked, html.tm-site-locked body { overflow: hidden !important; height: 100dvh !important; }
    #tmSiteLock {
      position: fixed; inset: 0; z-index: 99999;
      display: flex; align-items: center; justify-content: center; padding: 1.25rem;
      background:
        radial-gradient(circle at 50% 18%, rgba(212,175,55,0.2) 0%, transparent 56%),
        linear-gradient(135deg, #07120c 0%, #10241A 52%, #3f0e0e 100%);
      font-family: "Inter", system-ui, -apple-system, sans-serif;
      color: #fff;
      transition: opacity 0.3s ease, visibility 0.3s ease;
    }
    #tmSiteLock.is-unlocked { opacity: 0; visibility: hidden; pointer-events: none; }
    .tm-lock-card {
      width: 100%; max-width: 420px; padding: 2rem 1.6rem; border-radius: 1.4rem;
      background: rgba(16,36,26,0.94);
      border: 1.5px solid rgba(212,175,55,0.65);
      box-shadow: 0 28px 70px -18px rgba(0,0,0,0.85);
      text-align: center;
    }
    .tm-lock-card.is-shaking { animation: tmLockShake 0.38s ease; }
    @keyframes tmLockShake {
      0%, 100% { transform: translateX(0); }
      20%, 60% { transform: translateX(-8px); }
      40%, 80% { transform: translateX(8px); }
    }
    .tm-lock-icon {
      width: 56px; height: 56px; margin: 0 auto 1rem; border-radius: 999px;
      display: flex; align-items: center; justify-content: center;
      background: rgba(139,30,30,0.9); border: 1.5px solid #F3E5AB; color: #F3E5AB;
    }
    .tm-lock-icon svg { width: 26px; height: 26px; }
    .tm-lock-badge {
      display: inline-block; padding: 0.24rem 0.72rem; border-radius: 999px;
      background: rgba(212,175,55,0.18); border: 1px solid rgba(243,229,171,0.48);
      color: #F3E5AB; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase;
    }
    .tm-lock-title {
      margin: 0.75rem 0 0.45rem; font-family: "Playfair Display", Georgia, serif;
      font-size: 1.45rem; font-weight: 700; color: #fff; line-height: 1.25;
    }
    .tm-lock-desc { margin: 0 0 1.2rem; font-size: 0.85rem; line-height: 1.55; color: #d1fae5; }
    .tm-lock-input-wrap { position: relative; margin-bottom: 0.65rem; }
    .tm-lock-input {
      width: 100%; box-sizing: border-box; padding: 0.8rem 4rem 0.8rem 0.95rem;
      border-radius: 0.85rem; border: 1.5px solid rgba(212,175,55,0.48);
      background: rgba(7,18,12,0.86); color: #fff; font-size: 0.95rem; outline: none;
    }
    .tm-lock-input:focus { border-color: #F3E5AB; box-shadow: 0 0 0 3px rgba(212,175,55,0.22); }
    .tm-lock-toggle {
      position: absolute; right: 0.6rem; top: 50%; transform: translateY(-50%);
      padding: 0.3rem 0.55rem; border-radius: 0.5rem; border: 0;
      background: rgba(255,255,255,0.12); color: #e2e8f0; font-size: 0.72rem; font-weight: 600; cursor: pointer;
    }
    .tm-lock-error { margin: 0 0 0.7rem; font-size: 0.8rem; color: #fca5a5; font-weight: 600; min-height: 1.1em; }
    .tm-lock-btn {
      width: 100%; padding: 0.85rem 1rem; border-radius: 0.9rem; border: 0; cursor: pointer;
      background: linear-gradient(135deg, #F3E5AB 0%, #D4AF37 100%);
      color: #0A1811; font-size: 0.95rem; font-weight: 800;
      box-shadow: 0 10px 24px -10px rgba(212,175,55,0.7);
    }
    .tm-lock-btn:hover { filter: brightness(1.06); }
  `;
  (document.head || document.documentElement).appendChild(style);
  document.documentElement.classList.add('tm-site-locked');

  function mount() {
    if (document.getElementById('tmSiteLock')) return;
    const overlay = document.createElement('div');
    overlay.id = 'tmSiteLock';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'tmLockTitle');
    overlay.innerHTML = `
      <div class="tm-lock-card">
        <div class="tm-lock-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="4" y="11" width="16" height="10" rx="2"/>
            <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
            <circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none"/>
          </svg>
        </div>
        <span class="tm-lock-badge">Thuyết minh Sách ảnh • Tạm khóa</span>
        <h1 id="tmLockTitle" class="tm-lock-title">Nhập mật khẩu để truy cập</h1>
        <p class="tm-lock-desc">Triển lãm Sách ảnh &amp; 3 Tranh thuyết minh đang tạm thời giới hạn truy cập. Vui lòng nhập mật khẩu để mở xem.</p>
        <form id="tmLockForm" autocomplete="off" novalidate>
          <div class="tm-lock-input-wrap">
            <input id="tmLockInput" class="tm-lock-input" type="password" inputmode="numeric" placeholder="Nhập mật khẩu..." autocomplete="new-password" aria-label="Mật khẩu truy cập" />
            <button id="tmLockToggle" class="tm-lock-toggle" type="button">Hiện</button>
          </div>
          <p id="tmLockError" class="tm-lock-error" role="alert" aria-live="polite"></p>
          <button type="submit" class="tm-lock-btn">Mở khóa trang web</button>
        </form>
      </div>
    `;
    document.body.appendChild(overlay);

    const form = overlay.querySelector('#tmLockForm');
    const input = overlay.querySelector('#tmLockInput');
    const toggle = overlay.querySelector('#tmLockToggle');
    const errEl = overlay.querySelector('#tmLockError');
    const card = overlay.querySelector('.tm-lock-card');

    toggle.addEventListener('click', () => {
      const show = input.type === 'text';
      input.type = show ? 'password' : 'text';
      toggle.textContent = show ? 'Hiện' : 'Ẩn';
      input.focus();
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) {
        errEl.textContent = 'Vui lòng nhập mật khẩu để tiếp tục.';
        input.focus();
        return;
      }
      const hex = await computeSha256Hex(val);
      if (hex === LOCK_CFG.passHashHex) {
        errEl.textContent = '';
        try { sessionStorage.setItem(LOCK_CFG.storageKey, '1'); } catch (_) {}
        window.__SITE_LOCKED__ = false;
        document.documentElement.classList.remove('tm-site-locked');
        overlay.classList.add('is-unlocked');
        setTimeout(() => overlay.remove(), 340);
        window.dispatchEvent(new CustomEvent('csdt-site-unlocked'));
      } else {
        errEl.textContent = 'Mật khẩu chưa đúng. Vui lòng kiểm tra và thử lại.';
        card.classList.remove('is-shaking');
        void card.offsetWidth;
        card.classList.add('is-shaking');
        input.select();
        input.focus();
      }
    });

    setTimeout(() => input.focus(), 120);
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
