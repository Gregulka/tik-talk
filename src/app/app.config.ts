import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

// provideHttpClient — функция-провайдер, которая регистрирует HttpClient во всём приложении.
// Без неё сервис упадёт в рантайме с ошибкой "No provider for HttpClient!".
// Обрати внимание: импортируется из @angular/common/http, а не из @angular/core.
import { provideHttpClient } from '@angular/common/http';

// appConfig — глобальные настройки приложения (подключаются в main.ts при старте).
// providers — список "сервисов на всё приложение". Всё, что здесь перечислено,
// Angular создаёт один раз и раздаёт всем, кто попросит через inject(...).
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(), // ловит глобальные ошибки браузера
    provideRouter(routes),                // подключает роутинг (пока маршрутов нет)

    // Регистрируем HttpClient. Именно после этой строки inject(HttpClient)
    // в любом сервисе начнёт работать.
    provideHttpClient(),
  ]
};
