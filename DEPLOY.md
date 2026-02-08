# FinApp auf Google (Firebase Hosting) deployen

So kannst du die App im Browser auf dem Smartphone öffnen – mit deinem Google-Konto, kostenlos.

## Voraussetzungen

- **Node.js** auf dem PC: [nodejs.org](https://nodejs.org) (LTS) – falls noch nicht installiert.
- **Google-Konto** (z.B. Gmail).

---

## Schritte

### 1. Firebase CLI installieren

In einer Konsole (PowerShell oder CMD) im Projektordner:

```bash
npm install -g firebase-tools
```

### 2. Bei Google anmelden

```bash
firebase login
```

Es öffnet sich der Browser – dort mit deinem Google-Konto einloggen und Zugriff erlauben.

### 3. Firebase-Projekt in der **Web-Konsole** anlegen (wichtig)

Damit keine Berechtigungsfehler (403) entstehen, das Projekt zuerst im Browser anlegen:

1. Öffne **[Firebase Console](https://console.firebase.google.com)** und melde dich mit deinem Google-Konto an.
2. Klicke **„Projekt hinzufügen“** (bzw. „Add project“).
3. Projektname eingeben (z.B. **FinApp** oder **finapp-ingelheim**) → **Weiter**.
4. Google Analytics optional (kannst du deaktivieren) → **Weiter** → **Projekt erstellen**.
5. Wenn „Projekt ist bereit“ erscheint → **Weiter** (oder Konsole schließen).

### 4. Projekt mit der CLI verbinden

Im Projektordner (FinApp):

```bash
firebase init hosting
```

- **"Use an existing project"** wählen und das soeben in der Konsole angelegte Projekt auswählen (z.B. **finapp-ingelheim** oder **FinApp**).
- **"What do you want to use as your public directory?"** → **`.`** (nur einen Punkt) eingeben und Enter.
- **"Configure as a single-page app?"** → **No** (N).
- **"Set up automatic builds with GitHub?"** → **No**.

### 5. Deploy ausführen

```bash
firebase deploy
```

Am Ende siehst du eine URL, z.B.:

```
Hosting URL: https://finapp-xxxxx.web.app
```

Diese URL im Browser auf dem Smartphone öffnen – die App läuft dann von Google (HTTPS).

---

## Später: Änderungen erneut deployen

Nach Änderungen an der App einfach wieder im Projektordner ausführen:

```bash
firebase deploy
```

Die gleiche URL funktioniert weiter.

---

## Hinweise

- **Kosten:** Firebase Hosting hat einen kostenlosen Tarif (z.B. 10 GB Speicher, Traffic für kleine Apps reicht).
- **HTTPS:** Die URL ist automatisch mit HTTPS – sicher und gut für Mobilgeräte.
- **Projekt umbenennen/URL:** Unter [Firebase Console](https://console.firebase.google.com) → dein Projekt → Hosting kannst du die Domain anpassen oder eine eigene Domain verbinden.

---

## Fehler: „403 – The caller does not have permission“

Dieser Fehler tritt auf, wenn das Projekt nur über die **Google Cloud Console** (oder die CLI) angelegt wurde. Firebase braucht ein Projekt, das über die **Firebase Console** angelegt wurde.

**Lösung:**

1. **[Firebase Console](https://console.firebase.google.com)** im Browser öffnen.
2. **Neues Projekt** anlegen (z.B. Name **FinApp** oder **finapp-ingelheim**; wenn „finapp-ingelheim“ schon als reines GCP-Projekt existiert, nimm einen anderen Namen wie **finapp-host**).
3. Nach dem Anlegen in der Konsole im Projektordner:
   ```bash
   firebase use <deine-projekt-id>
   firebase deploy
   ```
   Wenn Hosting noch nicht konfiguriert war:
   ```bash
   firebase init hosting
   ```
   Dabei **„Use an existing project“** wählen und das **in der Firebase Console** angelegte Projekt auswählen. Public directory: **`.`**.
4. Anschließend wieder **`firebase deploy`** ausführen.
