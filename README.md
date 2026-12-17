# НЕВАСТРОЙ — корпоративный сайт строительной компании

Сайт строительной компании «НЕВАСТРОЙ» (Казань, Республика Татарстан): услуги, объекты, техника, галерея, сертификаты, форма заявки с загрузкой фото, ИИ-консультант на базе GigaChat и админ-панель.

## 🔗 Ссылки

- **Фронтенд (Vercel):** https://nevastroy-site.vercel.app
- **Бэкенд (Render):** https://nevastroy-site-1.onrender.com
- **Swagger:** https://nevastroy-site-1.onrender.com/api-docs

## 🛠 Стек

**Фронтенд:**
- Vue 3 (Composition API) + TypeScript + Vite
- Vue Router (SPA, защита роутов, динамические title/description)
- Pinia
- Axios
- Vue Toastification
- AOS (анимации при скролле)
- EmailJS (автоответ клиенту на email)
- Яндекс.Метрика (аналитика + Вебвизор, хиты при смене роутов)

**Бэкенд:**
- Node.js + Express + TypeScript (`tsx`)
- Prisma ORM + PostgreSQL (Neon)
- JWT-авторизация админа
- Zod (валидация)
- Swagger (документация API)
- Winston (логирование)
- Telegram Bot API (уведомления о заявках, HTML-формат, ссылка на фото и админку)
- imgBB API (загрузка фото к заявкам, лимит 30 MB)
- GigaChat (Сбер) — ИИ-консультант
- express-rate-limit (защита `/api/chat`)
- Resend (резервный/альтернативный почтовый провайдер)

## ⚙️ Функционал

### Клиентская часть
- Страницы: Главная, О компании, Наши объекты, Сертификаты, Услуги, Наша техника, Галерея, Контакты, Политика конфиденциальности, 404.
- Адаптивная вёрстка (мобильные, планшеты, десктоп).
- Форма обратной связи: валидация, чекбокс согласия на обработку ПДн, загрузка фото (через imgBB), защита от двойной отправки.
- Автоответ на email клиента (EmailJS).
- ИИ-консультант (чат): GigaChat, сохранение истории в localStorage, быстрые вопросы, копирование ответа, кнопка «Оставить заявку».
- Cookie-баннер.
- SEO: мета-теги, Open Graph, robots.txt, sitemap.xml, подтверждение Яндекс.Вебмастера.

### Админ-панель (`/adminpanel`, защищена JWT)
- Авторизация (`/login`).
- Заявки: фильтры (новые / выполненные / архив / все), поиск по имени/телефону/email, пагинация.
- Смена статусов, удаление, экспорт заявок и логов чата в CSV.
- Просмотр фото к заявке.
- Просмотр логов ИИ-чата.
- Тёмная тема.
- Кнопка выхода, переход на главную.

## 🚀 Локальный запуск

### Требования
- Node.js 20+ (рекомендуется 24)
- PostgreSQL (Neon или локальный)
- Аккаунты: imgBB, EmailJS, Telegram Bot, GigaChat (Сбер)

### Бэкенд
```bash
cd backend
cp .env.example .env
# заполнить .env
npm install
npx prisma migrate dev
npx prisma generate
npm run dev

Фронтенд
cd frontend
cp .env.example .env
# заполнить .env
npm install
npm run dev

Docker (бэкенд)
docker compose up --build
Бэкенд поднимется на http://localhost:5178

Переменные окружения
backend/.env
PORT=5178
DATABASE_URL=postgresql://user:pass@host/neondb?sslmode=require
JWT_SECRET=your_jwt_secret
TELEGRAM_TOKEN=your_telegram_bot_token
TELEGRAM_CHAT_ID=your_telegram_chat_id
FRONTEND_URL=http://localhost:5173
IMGBB_API_KEY=your_imgbb_key
GIGACHAT_AUTH_KEY=your_gigachat_auth_key
RESEND_API_KEY=your_resend_key

frontend/.env
VITE_API_URL=http://localhost:5178
VITE_EMAILJS_SERVICE_ID=service_xxx
VITE_EMAILJS_TEMPLATE_ID=template_xxx
VITE_EMAILJS_PUBLIC_KEY=xxx

API (основное)
Метод	Путь	Описание	Авторизация
GET	/api/ping	Проверка БД (keep-alive)
POST	/api/upload-photo	Загрузка фото к заявке (imgBB)
POST	/api/add	Создать заявку
GET	/api/requests	Список заявок (фильтр по статусу) -	JWT
PUT	/api/change/:id	Сменить статус заявки - JWT
DELETE	/api/deletefrombd/:id	Удалить заявку -	JWT
POST	/api/chat	Запрос к ИИ-консультанту (GigaChat)	- (rate-limit)
GET	/api/logs	Логи ИИ-чата	JWT
GET	/api/export	Экспорт заявок/логов в CSV	JWT
POST	/login	Авторизация админа
Полная документация - в Swagger: /api-docs.

База данных
PostgreSQL (Neon). Модели Prisma:
Request - заявки (name, email, phone, message, photo, status, createdAt, updatedAt).
Admin - администраторы (login, password-хеш).
ChatLog - история вопросов и ответов ИИ.

🌐 Деплой
Фронтенд: Vercel (автодеплой при пуше в main).
Бэкенд: Render (автодеплой при пуше в main).
БД: Neon (PostgreSQL, бесплатный тариф).
Keep-alive: cron-job.org пингует /api/ping каждые 5 минут, чтобы Neon и Render не засыпали.

Структура
backend/
  prisma/              # schema.prisma, миграции
  src/
    controllers/       # database, ai (GigaChat), login, upload (imgBB)
    routes/            # database.routes, login.routes + Swagger
    middleware/        # JWT-защита
    schemas/           # zod-валидация
    utils/             # logger (winston), mailer
    server.ts          # точка входа
  Dockerfile
  .env.example
frontend/
  src/
    views/             # MainPage, AboutCompany, ObjectsCompany, CertificatesCompany,
                       # ServicesCompany, OurTechnic, GalleryCompany, ContactsCompany,
                       # LoginPage, AdminPanel, PrivacyPage, NotFound
    components/        # Header, Footer, AIchat
    router/            # роутер + мета-теги + Яндекс.Метрика
    assets/            # логотип
  public/              # favicon.png, robots.txt, sitemap.xml, og-image.jpg
  .env.example
docker-compose.yml
