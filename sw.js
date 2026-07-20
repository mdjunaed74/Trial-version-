// sw.js - Service Worker for Offline PWA Support

const CACHE_NAME = "project74-v1";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./main.js",
  "./knowledge.js",
  "./manifest.json",
  "https://unpkg.com/feather-icons"
];

// ১. সার্ভিস ওয়ার্কার ইনস্টল ও ফাইল ক্যাশিং
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[PWA] Caching app shell & assets...");
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// ২. পুরোনো ক্যাশ ডিলিট ও সার্ভিস ওয়ার্কার এক্টিভেশন
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            console.log("[PWA] Clearing old cache:", cache);
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// ৩. নেটওয়ার্ক রিকোয়েস্ট ইন্টারসেপ্ট ও অফলাইন ক্যাশ থেকে সাপোর্ট
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).catch(() => {
        // অফলাইনে ইন্টারনেট না থাকলে ডিফল্ট index.html রিটার্ন করবে
        if (event.request.mode === "navigate") {
          return caches.match("./index.html");
        }
      });
    })
  );
});