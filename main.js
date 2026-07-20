import { searchOfflineAI, translations } from "./knowledge.js";

// 🔒 Owner Credentials (সিক্রেট ওনার আইডেন্টিটি)
const OWNER_EMAIL = "junaed@project74.com";
const OWNER_PIN = "7474";

document.addEventListener("DOMContentLoaded", async () => {
  // ১. Feather Icons ইনিশিয়ালাইজেশন
  if (window.feather) feather.replace();

  // ২. ফুটার বছর আপডেট
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ==========================================
  // ৩. ডাইনামিক ভাষা পরিবর্তন (Bangla / English)
  // ==========================================
  const languageSelect = document.getElementById("languageSelect");

  const updateLanguage = (lang) => {
    let selectedLang = lang;
    if (lang === "auto") {
      const navLang = navigator.language || navigator.userLanguage;
      selectedLang = navLang.startsWith("bn") ? "bn" : "en";
    }

    const t = translations[selectedLang] || translations["bn"];

    const heroDesc = document.querySelector(".hero-desc");
    if (heroDesc) heroDesc.textContent = t.heroDesc;

    const aiBtn = document.querySelector('.hero-buttons a[href="#ai"]');
    if (aiBtn) aiBtn.innerHTML = `<i data-feather="cpu"></i> ${t.aiBtn}`;

    const msgBtn = document.querySelector('.hero-buttons a[href="#chat"]');
    if (msgBtn) msgBtn.innerHTML = `<i data-feather="message-square"></i> ${t.msgBtn}`;

    const aiTitle = document.querySelector("#ai .section-title");
    if (aiTitle) aiTitle.textContent = t.aiTitle;
    
    const aiSub = document.querySelector("#ai .section-subtitle");
    if (aiSub) aiSub.textContent = t.aiSub;

    const clearBtn = document.getElementById("clearChatBtn");
    if (clearBtn) clearBtn.innerHTML = `<i data-feather="trash-2"></i> ${t.clearBtn}`;

    const chatInput = document.getElementById("chatInput");
    if (chatInput) chatInput.placeholder = t.inputPlaceholder;

    const navItems = document.querySelectorAll(".bottom-nav .nav-item span");
    if (navItems.length >= 4) {
      navItems[0].textContent = t.navHome;
      navItems[1].textContent = t.navAi;
      navItems[2].textContent = t.navChat;
      navItems[3].textContent = t.navSettings;
    }

    if (window.feather) feather.replace();
    localStorage.setItem("p74_lang", lang);
  };

  if (languageSelect) {
    const savedLang = localStorage.getItem("p74_lang") || "bn";
    languageSelect.value = savedLang;
    updateLanguage(savedLang);

    languageSelect.addEventListener("change", (e) => {
      updateLanguage(e.target.value);
    });
  }

  // ==========================================
  // ৪. থিম ও ফন্ট সাইজ কন্ট্রোল
  // ==========================================
  const themeSelect = document.getElementById("themeSelect");
  if (themeSelect) {
    const savedTheme = localStorage.getItem("p74_theme") || "dark";
    document.body.className = `theme-${savedTheme}`;
    themeSelect.value = savedTheme;

    themeSelect.addEventListener("change", (e) => {
      const selectedTheme = e.target.value;
      document.body.className = `theme-${selectedTheme}`;
      localStorage.setItem("p74_theme", selectedTheme);
    });
  }

  const fontSizeSelect = document.getElementById("fontSizeSelect");
  if (fontSizeSelect) {
    fontSizeSelect.addEventListener("change", (e) => {
      document.body.classList.remove("font-small", "font-normal", "font-large");
      document.body.classList.add(`font-${e.target.value}`);
    });
  }

  // ==========================================
  // ৫. 🛡️ সিক্রেট ওনার অ্যাডমিন প্যানেল এক্সেস
  // ==========================================
  const secretBtn = document.getElementById("secretOwnerAccessBtn");
  const adminSection = document.getElementById("admin");

  if (secretBtn && adminSection) {
    secretBtn.addEventListener("click", () => {
      const password = prompt("ওনার সিক্রেট পিন পাসওয়ার্ড দিন:");
      if (password === OWNER_PIN) {
        adminSection.style.display = "block";
        adminSection.scrollIntoView({ behavior: "smooth" });
        alert("🛡️ ওনার প্যানেল সফলভাবে আনলক হয়েছে!");
      } else {
        alert("❌ ভুল পাসওয়ার্ড! এক্সেস ডিনাইড।");
      }
    });
  }

  // ==========================================
  // ৬. 🔐 Auth & Login Handling
  // ==========================================
  const authModal = document.getElementById("authModal");
  const profileBtn = document.getElementById("profileBtn");
  const closeAuthModal = document.getElementById("closeAuthModal");
  const emailAuthForm = document.getElementById("emailAuthForm");
  const googleAuthBtn = document.getElementById("googleAuthBtn");
  const guestAuthBtn = document.getElementById("guestAuthBtn");

  if (profileBtn && authModal) {
    profileBtn.addEventListener("click", () => authModal.classList.add("show"));
  }
  if (closeAuthModal) {
    closeAuthModal.addEventListener("click", () => authModal.classList.remove("show"));
  }

  if (emailAuthForm) {
    emailAuthForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("authEmail").value;
      alert(`স্বাগতম! ${email} অ্যাকাউন্ট দিয়ে সফলভাবে লগইন করা হয়েছে।`);
      
      if (email === OWNER_EMAIL) {
        if (adminSection) adminSection.style.display = "block";
      }

      authModal.classList.remove("show");
    });
  }

  if (googleAuthBtn) {
    googleAuthBtn.addEventListener("click", () => {
      alert("🌐 Google দিয়ে সফলভাবে লগইন করা হয়েছে!");
      authModal.classList.remove("show");
    });
  }

  if (guestAuthBtn) {
    guestAuthBtn.addEventListener("click", () => {
      const randomGuestId = "J74-GUEST-" + Math.floor(1000 + Math.random() * 9000);
      alert(`👤 গেস্ট হিসেবে প্রবেশ করেছেন!\nআপনার গেস্ট আইডি: ${randomGuestId}`);
      authModal.classList.remove("show");
    });
  }

  // ==========================================
  // ৭. 🤖 AI চ্যাট সিস্টেম & ভয়েস ইনপুট
  // ==========================================
  const chatInput = document.getElementById("chatInput");
  const sendBtn = document.getElementById("sendBtn");
  const chatMessages = document.getElementById("chatMessages");
  const voiceBtn = document.getElementById("voiceBtn");
  const clearChatBtn = document.getElementById("clearChatBtn");

  const handleSendMessage = () => {
    const text = chatInput.value.trim();
    if (!text) return;

    const userMsg = document.createElement("div");
    userMsg.className = "chat-bubble user";
    userMsg.textContent = text;
    chatMessages.appendChild(userMsg);

    chatInput.value = "";
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
      const aiReplyText = searchOfflineAI(text) || "দুঃখিত, এই বিষয়টি আমার অফলাইন মেমোরিতে নেই। তবে অনলাইনে অনুসন্ধান করা হচ্ছে...";
      
      const aiMsg = document.createElement("div");
      aiMsg.className = "chat-bubble ai";
      aiMsg.textContent = aiReplyText;
      chatMessages.appendChild(aiMsg);

      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 400);
  };

  if (sendBtn) sendBtn.addEventListener("click", handleSendMessage);
  if (chatInput) {
    chatInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") handleSendMessage();
    });
  }

  if (clearChatBtn && chatMessages) {
    clearChatBtn.addEventListener("click", () => {
      chatMessages.innerHTML = `<div class="chat-bubble ai">👋 হ্যালো! আমি Project 74 AI। কীভাবে সাহায্য করতে পারি?</div>`;
    });
  }

  if (voiceBtn) {
    voiceBtn.addEventListener("click", () => {
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.lang = 'bn-BD';
        
        recognition.onstart = () => {
          voiceBtn.style.color = "var(--primary)";
        };

        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          if (chatInput) chatInput.value = transcript;
          voiceBtn.style.color = "var(--text-main)";
        };

        recognition.onerror = () => {
          voiceBtn.style.color = "var(--text-main)";
        };

        recognition.start();
      } else {
        alert("আপনার ব্রাউজারে ভয়েস ইনপুট সাপোর্ট করে না।");
      }
    });
  }

  // ==========================================
  // ৮. 👥 Group System Logic
  // ==========================================
  const createGroupBtn = document.getElementById("createGroupBtn");
  const groupModal = document.getElementById("groupModal");
  const closeGroupModal = document.getElementById("closeGroupModal");
  const createGroupForm = document.getElementById("createGroupForm");
  const groupList = document.getElementById("groupList");

  if (createGroupBtn && groupModal) {
    createGroupBtn.addEventListener("click", () => groupModal.classList.add("show"));
  }
  if (closeGroupModal) {
    closeGroupModal.addEventListener("click", () => groupModal.classList.remove("show"));
  }

  if (createGroupForm) {
    createGroupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const gName = document.getElementById("groupName").value.trim();
      const gPrivacy = document.getElementById("groupPrivacy").value;
      const randomGId = "J74-GRP-" + Math.floor(100 + Math.random() * 900);

      if (groupList) {
        if (groupList.querySelector(".text-sub")) {
          groupList.innerHTML = "";
        }

        const groupCard = document.createElement("div");
        groupCard.className = "card glass-card";
        groupCard.style.marginBottom = "10px";
        groupCard.style.padding = "15px";
        groupCard.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <h4 style="color: var(--primary);">${gName}</h4>
              <p style="font-size: 11px; color: var(--text-sub);">ID: ${randomGId} | Mode: ${gPrivacy.toUpperCase()}</p>
            </div>
            <button class="btn btn-sm btn-outline">Enter Chat</button>
          </div>
        `;
        groupList.appendChild(groupCard);
      }

      alert(`🎉 "${gName}" গ্রুপ সফলভাবে তৈরি হয়েছে!\nগ্রুপ আইডি: ${randomGId}`);
      createGroupForm.reset();
      if (groupModal) groupModal.classList.remove("show");
    });
  }

  // ==========================================
  // ৯. 🔲 QR Modal & Tab Navigation
  // ==========================================
  const qrBtn = document.getElementById("qrBtn");
  const qrModal = document.getElementById("qrModal");
  const closeQrModal = document.getElementById("closeQrModal");

  if (qrBtn && qrModal) {
    qrBtn.addEventListener("click", () => qrModal.classList.add("show"));
  }
  if (closeQrModal) {
    closeQrModal.addEventListener("click", () => qrModal.classList.remove("show"));
  }

  const tabBtns = document.querySelectorAll(".chat-hub-tabs .tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-tab");

      tabBtns.forEach((b) => b.classList.remove("active"));
      tabContents.forEach((c) => c.classList.remove("active"));

      btn.classList.add("active");
      const activeContent = document.getElementById(targetTab);
      if (activeContent) activeContent.classList.add("active");
    });
  });
});