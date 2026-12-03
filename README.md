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

# Інструкція для контролерів: запуск сканера QR-кодів з телефону

Ця інструкція пояснює, як відкрити вебсканер **Eventify QR Scanner** на смартфоні в локальній мережі, надати браузеру доступ до камери та перевіряти квитки на вході.

## 1. Підготовка перед початком роботи

1. **Підключення до мережі:** телефон контролера та сервер/ПК з запущеним проєктом мають бути підключені до однієї мережі Wi-Fi.
2. **Обліковий запис контролера:** для перевірки квитків потрібен **JWT access-токен** користувача з правами персоналу (`is_staff=True`). Якщо використати токен звичайного покупця, система відхилить запит із помилкою доступу (`403 Forbidden`).
3. **Запуск серверів на ПК (якщо розгортається локально):**
   * Фронтенд запущено з доступом по мережі та `HTTPS` (`npm run dev -- --host 0.0.0.0`, наприклад `https://192.168.0.119:5173/`).
   * Бекенд запущено на всіх мережевих інтерфейсах (`python manage.py runserver 0.0.0.0:8000`), а у `.env` фронтенду вказано `VITE_API_BASE_URL=http://<IP-адреса-ПК>:8000/api`.

## 2. Налаштування браузера Chrome на телефоні (Android)

Оскільки в локальній мережі використовується локальний `HTTPS`-сертифікат, браузер за замовчуванням може блокувати запуск камери з міркувань безпеки. Щоб увімкнути камеру:

1. Відкрий **Google Chrome** на телефоні та перейди за адресою:
   ```text
   chrome://flags
   ```
2. У рядку пошуку вгорі знайди параметр Insecure origins treated as secure.
3. Переведи його в режим Enabled.
4. У текстовому полі під ним вкажи адресу сканера (з актуальним IP сервера, наприклад):
```Plaintext
[https://192.168.0.119:5173](https://192.168.0.119:5173),[http://192.168.0.119:5173](http://192.168.0.119:5173)
```
5. Натисни кнопку Relaunch унизу екрана, щоб перезапустити Chrome.

## 3. Відкриття сайту та надання дозволу на камеру

1. Після перезапуску Chrome відкрий посилання на сканер:
   ```text
   https://<IP-адреса-ПК>:5173/
   ```
   (наприклад, https://192.168.0.119:5173/)

2. Якщо з’явиться екран попередження про сертифікат безпеки («Підключення не захищене»):
Натисни «Додатково» (Advanced).
Натисни «Перейти на сайт ... (небезпечно)» (Proceed to ... (unsafe)).
Перевір дозвіл на камеру для сайту:
Натисни іконку налаштувань / замка зліва від адресного рядка.
Перейди в «Дозволи» (Permissions) → «Камера» (Camera) та вибери «Дозволити» (Allow).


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
