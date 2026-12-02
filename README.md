# Eventify QR Scanner

Вебдодаток для сканування та верифікації QR-кодів квитків сервісу **Eventify**. Працює у браузері через камеру пристрою або з ручним введенням токена та звертається до бекенду `tickets-backend` (`POST /api/tickets/verify/`), щоб перевірити квиток і позначити його як використаний.

## Що знадобиться перед початком

* Встановлені **Node.js** (рекомендовано актуальну LTS-версію) та **npm**.
* Запущений бекенд **Eventify** (`tickets-backend`) — локально або на доступному URL.
* Акаунт контролера / користувача в системі та його **JWT-токен** (access token) для авторизації запитів перевірки квитків.
* Вебкамера на ПК або камера смартфона (для сканування QR-кодів у браузері).

## Як запустити сайт локально

### 1. Клонування та встановлення залежностей

Відкрий термінал (наприклад, PowerShell у Windows) і виконай:

```powershell
git clone [https://github.com/burdeynainnaa/eventify-qr-scanner.git](https://github.com/burdeynainnaa/eventify-qr-scanner.git)
cd eventify-qr-scanner
npm install
```

### 2. Налаштування змінних оточення

Скопіюй приклад конфігурації та відкрий .env:
```
Copy-Item .env.example .env
```
У файлі .env вкажи адресу бекенду (tickets-backend) та інші необхідні змінні (за потреби перевір змінні у .env.example і src/api.ts).

### 3. Запуск сервера розробки

```
npm run dev
```

Після запуску Vite виведе локальну адресу в терміналі — зазвичай це http://localhost:5173. Відкрий її у браузері.

## Як перевірити квиток на сайті

Відкрий сторінку сканера за адресою http://localhost:5173.

Введи токен доступу (JWT) контролера в відповідне поле інтерфейсу, щоб запити до бекенду проходили авторизацію.

Обери спосіб перевірки квитка:

Через камеру: натисни кнопку запуску сканера, дозволь браузеру доступ до камери та наведи камеру на QR-код квитка.

Вручну: встав або введи токен квитка у поле ручної перевірки та підтверди запит.

Подивись результат перевірки:

VALID — квиток дійсний, прохід дозволено, бекенд позначає квиток як використаний і фіксує час погашення.

ALREADY_USED — квиток уже був просканований і використаний раніше (повторний прохід не має пропускатися).

INVALID — токен порожній, некоректний або квиток із таким кодом не знайдено.

Примітка: якщо браузер блокує камеру на іншому пристрої в локальній мережі через HTTP, використовуй localhost на поточному пристрої або перевірку через ручне введення токена.


## Перевірка сабміту та оформлення:

```
python check_submission.py
```

## Перевірка збірки проєкту (TypeScript + Vite):

```
npm run build
```





# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
