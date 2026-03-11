# Configurazione GitHub

Il repository Git locale è pronto con il primo commit. Per caricare il codice su GitHub:

## Opzione 1: Con GitHub CLI (consigliata)

1. **Autenticati** (apri un nuovo terminale se necessario):
   ```powershell
   gh auth login
   ```
   Segui le istruzioni per accedere al tuo account GitHub.

2. **Crea il repository e carica il codice**:
   ```powershell
   cd "c:\Users\Administrator\Downloads\@CURSOR\helloworld"
   gh repo create my-hello-world-app --public --source=. --remote=origin --push
   ```

## Opzione 2: Manuale

1. Vai su [github.com/new](https://github.com/new)
2. Crea un nuovo repository **pubblico** chiamato `my-hello-world-app`
3. **Non** inizializzare con README, .gitignore o license (il progetto li ha già)
4. Esegui nel terminale (sostituisci `TUO_USERNAME` con il tuo username GitHub):
   ```powershell
   cd "c:\Users\Administrator\Downloads\@CURSOR\helloworld"
   git remote add origin https://github.com/TUO_USERNAME/my-hello-world-app.git
   git push -u origin main
   ```
