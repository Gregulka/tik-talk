// ============================================================
//  СЕРВИС — это класс, который умеет общаться с backend-ом.
//  Компонент (App) не лезет в сеть сам, он просит сервис:
//  "дай мне данные". Так код не дублируется и его легче менять.
// ============================================================

// inject   — функция Angular, которая "достаёт" готовый объект из системы зависимостей (DI)
// Service  — декоратор Angular 22: помечает класс как сервис и сам регистрирует его в приложении
//            (аналог старого @Injectable({ providedIn: 'root' }))
import { inject, Service } from '@angular/core';

// HttpClient — встроенный класс Angular, который умеет делать HTTP-запросы (GET, POST, PUT, DELETE).
// Живёт он в отдельном пакете @angular/common/http, поэтому импортируется отдельно.
import { HttpClient } from '@angular/common/http';

// Observable — тип "поток данных". Запрос в сеть занимает время (50–200 мс),
// поэтому данные приходят НЕ сразу, а позже, "по потоку". Заранее описываем,
// что в этом потоке будет: Observable<unknown[]> = "придёт массив чего-то".
import { Observable } from 'rxjs';

@Service() // ← регистрирует сервис в приложении. Экземпляр создаётся один на всё приложение
export class ProfileService {
  // inject(HttpClient) — просим Angular выдать нам HttpClient.
  // private — снаружи это поле не нужно.
  // readonly — ссылку нельзя переприсвоить (защита от случайной ошибки).
  private readonly http = inject(HttpClient);

  // Адрес backend-а БЕЗ конкретного метода.
  // 8000 — порт, на котором Docker запустил FastAPI.
  // /yt-course — префикс из переменной ROOT_URL в файле .env бэкенда (settings.py).
  // Если бэкенд поднять на другом порту — менять нужно только эту строку.
  private readonly baseApiUrl = 'http://localhost:8000/yt-course';

  // Метод, который возвращает поток с данными. Сам запрос ещё НЕ выполнен —
  // он начнётся, когда кто-то подпишется (subscribe) на результат.
  //
  // : Observable<unknown[]> — обещание типа: "верну поток, внутри которого массив неизвестных элементов".
  // unknown лучше, чем any: any отключает проверки, а unknown требует сначала проверить тип.
  getTestAccounts(): Observable<unknown[]> {
    // this.http.get<unknown[]> — делаем GET-запрос.
    // <unknown[]> здесь ОЧЕНЬ важен: без него Angular считает, что вернулся просто Object,
    // и TypeScript не даст положить ответ в массив.
    //
    // `${...}` — шаблонная строка (обратные кавычки): подставляет baseApiUrl внутрь адреса.
    // Итоговый URL: http://localhost:8000/yt-course/account/test_accounts
    // Этот эндпоинт публичный — токен авторизации не нужен.
    return this.http.get<unknown[]>(`${this.baseApiUrl}/account/test_accounts`);
  }
}
