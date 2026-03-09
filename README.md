# 🕌 Kuranlı Oyun

> 4–12 yaş çocuklar için Kur'an sureleri ve duaları oyunla öğreten, tarayıcıda çalışan ücretsiz web uygulaması. **Çolak Yapım**

[![Web](https://img.shields.io/badge/Web-HTML%20%7C%20CSS%20%7C%20JS-blue)](#)
[![Offline](https://img.shields.io/badge/Çalışma-Offline-green)](#)

---

## 📖 Ne var?

| Bölüm | İçerik |
|-------|--------|
| 📖 **Sureler** | Fil, Kureyş, Kevser, Kafirun, Nasr, Tebbet, İhlas, Felak, Nas, Kadir – Arapça metin, Türkçe okunuş, anlam, **Dinle / Tekrar** (TTS) |
| 🤲 **Dualar** | Ayetel Kürsi, Amenerrasulu, Subhaneke, Ettehiyyatu, Salli, Barik, Amentü, Kunut, Yemek duası, Arabaya binerken – **Ezber modu** ile parça parça öğrenme |
| 🎮 **Oyunlar** | Kelime tamamlama, Sesi tahmin et, Ayet sıralama, Doğru okunuş, Boyama, Hafıza kartı, Koşu, Hızlı seçme, Yapboz, Balon, Harf bulmaca, Dinle ve seç, Eşleştirme, Soru-cevap |
| 🏆 **Ödüller** | Yıldız, altın, rozetler, sürpriz kutu; günlük giriş bonusu |
| 👤 **Profil** | Karakter seçimi, gece modu |
| 🔒 **Ebeveyn** | PIN ile panel, ilerleme özeti |

---

## 🚀 Hemen açmak

1. **`index.html`** dosyasına çift tıkla → tarayıcıda açılır.
2. Sunucu kurulumu yok; tüm dosyalar yerel çalışır (TTS için tarayıcı izni isteyebilir).

---

## 🌐 GitHub Pages ile yayınlamak

1. Bu repoyu GitHub’a yükle (push).
2. Repo sayfasında **Settings** → **Pages**.
3. **Source:** “Deploy from a branch”  
   **Branch:** `main`  
   **Folder:** `/ (root)`  
   **Save**
4. Birkaç dakika sonra site:  
   **`https://[kullanici-adin].github.io/kuranl-oyun/`**

---

## 📁 Proje yapısı

```
├── index.html   # Tek sayfa: splash, menü, sureler, dualar, oyunlar, ödüller, profil, ebeveyn
├── style.css    # Tema (turkuaz/altın), mobil uyumlu, çocuk dostu arayüz
├── data.js      # Sure ve dua metinleri (tam), oyun listesi, quiz/kelime verileri
├── app.js       # Sayfa geçişleri, localStorage, TTS (Dinle/Tekrar), tüm mini oyunlar
└── README.md    # Bu dosya
```

---

## ✅ Gereksinimler

- Modern tarayıcı (Chrome, Edge, Firefox, Safari)
- İnternet gerekmez (offline); TTS cihazda yüklü Türkçe ses kullanır

---

## 📜 Lisans

Eğitim amaçlıdır.
