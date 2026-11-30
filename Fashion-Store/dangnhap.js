/* =====================================================
   FASHION STORE - AUTHENTICATION (DEMO CLIENT-SIDE)
   Luu tai khoan va phien dang nhap trong localStorage.
   Chi dung cho do an/demo; khong thay the backend that.
===================================================== */
(() => {
  "use strict";

  const USERS_KEY = "fashionStoreUsers";
  const SESSION_KEY = "fashionStoreSession";
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_PATTERN = /^\d{10}$/;

  const readJSON = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      console.error(`Không thể đọc ${key} từ localStorage:`, error);
      return fallback;
    }
  };

  const getUsers = () => {
    const users = readJSON(USERS_KEY, []);
    return Array.isArray(users) ? users : [];
  };

  const getSession = () => readJSON(SESSION_KEY, null);

  const saveJSON = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Không thể lưu ${key} vào localStorage:`, error);
      return false;
    }
  };

  // PBKDF2 thay vì lưu mật khẩu nguyên văn. Đây vẫn chỉ là mô phỏng
  // phía trình duyệt, không phải cơ chế xác thực an toàn cho website thật.
  const hashPassword = async (password, saltHex) => {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("Trình duyệt chưa hỗ trợ mã hóa. Hãy mở website bằng HTTPS hoặc Live Server.");
    }

    const encoder = new TextEncoder();
    const salt = saltHex
      ? Uint8Array.from(saltHex.match(/.{1,2}/g).map(part => parseInt(part, 16)))
      : window.crypto.getRandomValues(new Uint8Array(16));

    const keyMaterial = await window.crypto.subtle.importKey(
      "raw",
      encoder.encode(password),
      "PBKDF2",
      false,
      ["deriveBits"]
    );

    const bits = await window.crypto.subtle.deriveBits(
      { name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" },
      keyMaterial,
      256
    );

    const hash = Array.from(new Uint8Array(bits))
      .map(byte => byte.toString(16).padStart(2, "0"))
      .join("");
    const saltResult = Array.from(salt)
      .map(byte => byte.toString(16).padStart(2, "0"))
      .join("");

    return { hash, salt: saltHex || saltResult };
  };

  const createModal = () => {
    if (document.getElementById("authOverlay")) return;

    const overlay = document.createElement("div");
    overlay.id = "authOverlay";
    overlay.className = "auth-overlay";
    overlay.hidden = true;
    overlay.innerHTML = `
      <section class="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="authTitle">
        <button class="auth-close" type="button" data-auth-close aria-label="Đóng">×</button>
        <div class="auth-brand">FASHION<span>STORE</span><i>.</i></div>
        <p class="auth-eyebrow">YOUR STYLE, YOUR STORY</p>

        <div class="auth-tabs" role="tablist" aria-label="Tài khoản">
          <button type="button" class="auth-tab is-active" data-auth-tab="login" role="tab" aria-selected="true">Đăng nhập</button>
          <button type="button" class="auth-tab" data-auth-tab="register" role="tab" aria-selected="false">Đăng ký</button>
        </div>

        <div class="auth-message" id="authMessage" role="alert" aria-live="polite"></div>

        <form id="authLoginForm" class="auth-form" novalidate>
          <h2 id="authTitle">Chào mừng trở lại</h2>
          <p class="auth-description">Đăng nhập để tiếp tục mua sắm cùng Fashion Store.</p>
          <label for="loginEmail">Email</label>
          <input id="loginEmail" name="email" type="email" autocomplete="email" placeholder="name@example.com" required>
          <small class="auth-field-error" data-error-for="loginEmail"></small>
          <label for="loginPassword">Mật khẩu</label>
          <input id="loginPassword" name="password" type="password" autocomplete="current-password" placeholder="Nhập mật khẩu" required>
          <small class="auth-field-error" data-error-for="loginPassword"></small>
          <button class="auth-submit" type="submit">ĐĂNG NHẬP</button>
        </form>

        <form id="authRegisterForm" class="auth-form" hidden novalidate>
          <h2 id="registerTitle">Tạo tài khoản</h2>
          <p class="auth-description">Điền thông tin để trở thành thành viên Fashion Store.</p>
          <label for="registerName">Họ và tên</label>
          <input id="registerName" name="name" type="text" autocomplete="name" maxlength="60" placeholder="Nguyễn Văn A" required>
          <small class="auth-field-error" data-error-for="registerName"></small>
          <label for="registerEmail">Email</label>
          <input id="registerEmail" name="email" type="email" autocomplete="email" placeholder="name@example.com" required>
          <small class="auth-field-error" data-error-for="registerEmail"></small>
          <label for="registerPhone">Số điện thoại</label>
          <input id="registerPhone" name="phone" type="tel" inputmode="numeric" autocomplete="tel" maxlength="10" placeholder="0123456789" required>
          <small class="auth-field-error" data-error-for="registerPhone"></small>
          <label for="registerPassword">Mật khẩu</label>
          <input id="registerPassword" name="password" type="password" autocomplete="new-password" minlength="8" placeholder="Ít nhất 8 ký tự" required>
          <small class="auth-field-error" data-error-for="registerPassword"></small>
          <label for="registerConfirm">Xác nhận mật khẩu</label>
          <input id="registerConfirm" name="confirm" type="password" autocomplete="new-password" placeholder="Nhập lại mật khẩu" required>
          <small class="auth-field-error" data-error-for="registerConfirm"></small>
          <button class="auth-submit" type="submit">TẠO TÀI KHOẢN</button>
        </form>

        <div id="authProfile" class="auth-profile" hidden>
          <div class="auth-avatar" aria-hidden="true">F</div>
          <h2 id="profileName"></h2>
          <p id="profileEmail"></p>
          <p id="profilePhone"></p>
          <button class="auth-submit" type="button" id="authLogout">ĐĂNG XUẤT</button>
        </div>

        <p class="auth-footnote">Thông tin tài khoản demo được lưu trên trình duyệt này.</p>
      </section>
    `;
    document.body.appendChild(overlay);
  };

  const showMessage = (message, type = "error") => {
    const box = document.getElementById("authMessage");
    if (!box) return;
    box.textContent = message;
    box.className = `auth-message is-visible ${type}`;
  };

  const clearMessage = () => {
    const box = document.getElementById("authMessage");
    if (box) {
      box.textContent = "";
      box.className = "auth-message";
    }
    document.querySelectorAll(".auth-field-error").forEach(node => node.textContent = "");
    document.querySelectorAll(".auth-form input").forEach(input => input.removeAttribute("aria-invalid"));
  };

  const setFieldError = (fieldId, message) => {
    const input = document.getElementById(fieldId);
    const error = document.querySelector(`[data-error-for="${fieldId}"]`);
    if (input) input.setAttribute("aria-invalid", "true");
    if (error) error.textContent = message;
  };

  const setMode = mode => {
    clearMessage();
    const loginForm = document.getElementById("authLoginForm");
    const registerForm = document.getElementById("authRegisterForm");
    const profile = document.getElementById("authProfile");
    loginForm.hidden = mode !== "login";
    registerForm.hidden = mode !== "register";
    profile.hidden = mode !== "profile";

    document.querySelectorAll("[data-auth-tab]").forEach(tab => {
      const active = tab.dataset.authTab === mode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    document.querySelector(".auth-tabs").hidden = mode === "profile";
    document.getElementById("authTitle").textContent =
      mode === "register" ? "Tạo tài khoản" : "Chào mừng trở lại";
  };

  const updateHeader = () => {
    const session = getSession();
    document.querySelectorAll("[data-auth-label]").forEach(label => {
      label.textContent = session && session.name ? session.name.split(/\s+/)[0] : "Tài khoản";
    });
    document.querySelectorAll("[data-auth-open]").forEach(button => {
      button.setAttribute("aria-label", session ? "Thông tin tài khoản" : "Đăng nhập hoặc đăng ký");
      button.classList.toggle("is-logged-in", Boolean(session));
    });
  };

  const openAuth = () => {
    const overlay = document.getElementById("authOverlay");
    overlay.hidden = false;
    document.body.classList.add("auth-lock-scroll");
    clearMessage();

    const session = getSession();
    if (session) {
      document.getElementById("profileName").textContent = session.name || "Thành viên";
      document.getElementById("profileEmail").textContent = session.email || "";
      document.getElementById("profilePhone").textContent = session.phone || "";
      setMode("profile");
    } else {
      setMode("login");
      document.getElementById("loginEmail").focus();
    }
  };

  const closeAuth = () => {
    document.getElementById("authOverlay").hidden = true;
    document.body.classList.remove("auth-lock-scroll");
  };

  const createSession = user => {
    const session = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      loggedInAt: new Date().toISOString()
    };
    if (!saveJSON(SESSION_KEY, session)) {
      showMessage("Không thể lưu phiên đăng nhập. Hãy kiểm tra cài đặt lưu trữ của trình duyệt.");
      return false;
    }
    updateHeader();
    return true;
  };

  const handleLogin = async event => {
    event.preventDefault();
    clearMessage();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    let valid = true;
    if (!EMAIL_PATTERN.test(email)) {
      setFieldError("loginEmail", "Vui lòng nhập email đúng định dạng.");
      valid = false;
    }
    if (!password) {
      setFieldError("loginPassword", "Vui lòng nhập mật khẩu.");
      valid = false;
    }
    if (!valid) return;

    const user = getUsers().find(item => item.email === email);
    if (!user) {
      showMessage("Email chưa được đăng ký hoặc thông tin đăng nhập không chính xác.");
      return;
    }

    try {
      const result = await hashPassword(password, user.salt);
      if (result.hash !== user.passwordHash) {
        showMessage("Email hoặc mật khẩu không chính xác.");
        return;
      }
      if (createSession(user)) {
        showMessage("Đăng nhập thành công!", "success");
        window.setTimeout(closeAuth, 650);
      }
    } catch (error) {
      showMessage(error.message || "Không thể xác minh mật khẩu.");
    }
  };

  const handleRegister = async event => {
    event.preventDefault();
    clearMessage();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const phone = document.getElementById("registerPhone").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirm = document.getElementById("registerConfirm").value;
    let valid = true;

    if (name.length < 2) {
      setFieldError("registerName", "Họ tên phải có ít nhất 2 ký tự.");
      valid = false;
    }
    if (!EMAIL_PATTERN.test(email)) {
      setFieldError("registerEmail", "Email không đúng định dạng, ví dụ name@gmail.com.");
      valid = false;
    }
    if (!PHONE_PATTERN.test(phone)) {
      setFieldError("registerPhone", "Số điện thoại phải gồm chính xác 10 chữ số.");
      valid = false;
    }
    if (password.length < 8) {
      setFieldError("registerPassword", "Mật khẩu phải có ít nhất 8 ký tự.");
      valid = false;
    }
    if (confirm !== password || !confirm) {
      setFieldError("registerConfirm", "Mật khẩu xác nhận không khớp.");
      valid = false;
    }
    if (!valid) return;

    const users = getUsers();
    if (users.some(user => user.email === email)) {
      setFieldError("registerEmail", "Email này đã được đăng ký.");
      return;
    }
    if (users.some(user => user.phone === phone)) {
      setFieldError("registerPhone", "Số điện thoại này đã được sử dụng.");
      return;
    }

    try {
      const credentials = await hashPassword(password);
      const user = {
        id: `FSU-${Date.now()}`,
        name,
        email,
        phone,
        salt: credentials.salt,
        passwordHash: credentials.hash,
        createdAt: new Date().toISOString()
      };
      users.push(user);
      if (!saveJSON(USERS_KEY, users)) {
        showMessage("Không thể lưu tài khoản. Hãy kiểm tra localStorage của trình duyệt.");
        return;
      }
      if (createSession(user)) {
        showMessage("Đăng ký thành công. Bạn đã được đăng nhập!", "success");
        window.setTimeout(closeAuth, 750);
      }
    } catch (error) {
      showMessage(error.message || "Đăng ký không thành công.");
    }
  };

  const logout = () => {
    try {
      localStorage.removeItem(SESSION_KEY);
      updateHeader();
      closeAuth();
    } catch (error) {
      showMessage("Không thể đăng xuất. Vui lòng thử lại.");
      console.error(error);
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    createModal();
    updateHeader();

    document.addEventListener("click", event => {
      if (event.target.closest("[data-auth-open]")) openAuth();
      if (event.target.closest("[data-auth-close]")) closeAuth();

      const tab = event.target.closest("[data-auth-tab]");
      if (tab) setMode(tab.dataset.authTab);
    });

    const overlay = document.getElementById("authOverlay");
    overlay.addEventListener("click", event => {
      if (event.target === overlay) closeAuth();
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !overlay.hidden) closeAuth();
    });

    document.getElementById("authLoginForm").addEventListener("submit", handleLogin);
    document.getElementById("authRegisterForm").addEventListener("submit", handleRegister);
    document.getElementById("authLogout").addEventListener("click", logout);

    window.addEventListener("storage", event => {
      if (event.key === SESSION_KEY || event.key === null) updateHeader();
    });
  });
})();
