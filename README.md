# 🌦️ Weather Multi-City App

## 📌 Panoramica del progetto

Questa è una semplice applicazione web basata su Node.js + Express che permette di ottenere informazioni meteo per una o più città utilizzando l’API di Open-Meteo.

⚠️ IMPORTANTE:  
Le città e i paesi devono essere inseriti in **inglese** (es. Rome, Milan, Florence).

---

## 🧰 Requisiti

Per eseguire il progetto è necessario avere installato:

- Node.js versione 18 o superiore (consigliata 24+)
- npm (incluso con Node.js)

Verifica installazione:

node -v  
npm -v  

---

## ⚙️ Installazione

### 1. Installa le dipendenze
npm install

### 2. Avvia il server
node server.js

### 3. Apri nel browser
http://localhost:3000

---

## 🚀 Utilizzo

### ✔️ Singola città
Rome

### ✔️ Più città
Rome,Milan,Florence

### ✔️ Paese (opzionale)
Italy

---

## 📊 Output di esempio

### Risposta UI
Rome, Italy  
🌡️ 18°C  
💨 10 km/h  
📊 Code: 2

Milan, Italy  
🌡️ 16°C  
💨 8 km/h  
📊 Code: 3

---

## ⚡ Funzionalità

- 🌍 Ricerca meteo per città
- 🔎 Supporto multi-città
- 🌤️ Dati meteo in tempo reale
- 📦 API REST con Express
- 🧠 Geocoding automatico (Open-Meteo)
- ⚠️ Gestione errori base
- 🌐 Interfaccia web semplice

---

## ❌ Gestione degli errori

### Città non trovata
City not found (use English names: Rome, Milan, Florence)

### Input mancante
Parametro 'city' mancante

### Errore server
Internal server error

---

## 🌍 API utilizzate

- Geocoding API  
https://geocoding-api.open-meteo.com/v1/search

- Weather API  
https://api.open-meteo.com/v1/forecast

---

## ⚠️ Nota importante

Le città devono essere in inglese:

- Roma → Rome  
- Milano → Milan  
- Firenze → Florence  
- Napoli → Naples  

---

## 🚀 Miglioramenti futuri

- 📍 Geolocalizzazione utente
- 🌦️ Icone meteo
- 📊 Grafici temperatura
- ⚡ Cache performance
- 🔎 Autocomplete città
- 🗺️ Mappa interattiva
- 📱 UI mobile