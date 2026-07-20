// knowledge.js - Offline AI Database Loader & Dynamic Search Logic

export const translations = {
  bn: {
    welcome: "Project 74-এ স্বাগতম",
    heroDesc: "পার্সোনাল ইকোসিস্টেম, স্মার্ট এআই অ্যাসিস্ট্যান্ট, প্রাইভেট মেসেজিং ও কমিউনিটি প্ল্যাটফর্ম",
    aiBtn: "🤖 এআই অ্যাসিস্ট্যান্ট",
    msgBtn: "💬 মেসেজ ও কমিউনিটি",
    aboutTitle: "আমার সম্পর্কে",
    aboutSub: "ডেভেলপার ও ক্রিয়েটর",
    aiTitle: "এআই অ্যাসিস্ট্যান্ট",
    aiSub: "Project 74 AI-কে যেকোনো প্রশ্ন করুন (অফলাইন ও অনলাইন সার্চ)",
    clearBtn: "🗑️ ক্লিয়ার",
    aiWelcomeMsg: "👋 হ্যালো! আমি Project 74 AI। কীভাবে সাহায্য করতে পারি?",
    inputPlaceholder: "বাংলা বা ইংরেজিতে প্রশ্ন করুন...",
    chatTitle: "চ্যাট ও কমিউনিটি",
    chatSub: "প্রাইভেট মেসেজিং, গ্রুপ সিস্টেম ও ফ্রেন্ড নেটওয়ার্ক",
    tabPrivate: "💬 প্রাইভেট চ্যাট",
    tabGroups: "👥 গ্রুপস",
    tabFriends: "👫 ফ্রেন্ডস সিস্টেম",
    settingsTitle: "সেটিংস ও কাস্টমাইজেশন",
    settingsSub: "থিম, ফন্ট সাইজ ও প্রাইভেসি কন্ট্রোল",
    themeLabel: "🎨 অ্যাপ থিম",
    fontLabel: "🔤 ফন্ট সাইজ",
    langLabel: "🌍 ভাষা (Language)",
    privacyLabel: "🔒 প্রোফাইল প্রাইভেসি",
    adminLabel: "🛡️ সিস্টেম অ্যাডমিন",
    navHome: "হোম",
    navAi: "এআই চ্যাট",
    navChat: "চ্যাট",
    navSettings: "সেটিংস"
  },
  en: {
    welcome: "Welcome to Project 74",
    heroDesc: "Personal Ecosystem, Smart AI Assistant, Private Messaging & Community Platform",
    aiBtn: "🤖 AI Assistant",
    msgBtn: "💬 Messages & Community",
    aboutTitle: "About Me",
    aboutSub: "Developer & Creator",
    aiTitle: "AI Assistant",
    aiSub: "Ask Project 74 AI (Offline & Online Search)",
    clearBtn: "🗑️ Clear",
    aiWelcomeMsg: "👋 Hello! I am Project 74 AI. How can I help you today?",
    inputPlaceholder: "Ask in Bangla or English...",
    chatTitle: "Chat & Community",
    chatSub: "Private Messaging, Group System & Friend Network",
    tabPrivate: "💬 Private Chat",
    tabGroups: "👥 Groups",
    tabFriends: "👫 Friend System",
    settingsTitle: "Settings & Customization",
    settingsSub: "Theme, Font Size & Privacy Control",
    themeLabel: "🎨 App Theme",
    fontLabel: "🔤 Font Size",
    langLabel: "🌍 Language",
    privacyLabel: "🔒 Profile Privacy",
    adminLabel: "🛡️ System Admin",
    navHome: "Home",
    navAi: "AI Chat",
    navChat: "Chat",
    navSettings: "Settings"
  }
};

let offlineData = [];

// data.json ফাইল থেকে অফলাইন ডাটা ফেচ করার ফাংশন
export const loadOfflineDatabase = async () => {
  try {
    const response = await fetch('./data.json');
    offlineData = await response.json();
    console.log("Offline AI Database Loaded Successfully!");
  } catch (error) {
    console.error("Failed to load data.json:", error);
  }
};

// Fuzzy/Keyword Matching Search Logic
export const searchOfflineAI = (query) => {
  if (!query) return null;
  const cleanQuery = query.toLowerCase().trim();

  for (let item of offlineData) {
    if (item.keywords.some(key => cleanQuery.includes(key.toLowerCase()))) {
      return item.answer;
    }
  }
  return null;
};

// ইনিশিয়াল ডাটা লোড কল
loadOfflineDatabase();