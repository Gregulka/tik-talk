import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProfileCard } from './common-ui/profile-card/profile-card';

// Подключаем наш сервис: именно он знает адрес backend-а и умеет делать запросы
import { ProfileService } from './data/services/profile';

// JsonPipe — встроенный "пайп" для вывода объекта в шаблон в виде читаемого JSON.
// Без него Angular не умеет печатать объекты и массивы в HTML.
import { JsonPipe } from '@angular/common';

@Component({
  // imports — список всего, что используется в HTML этого компонента:
  // ProfileCard — наш компонент-карточка, JsonPipe — пайп | json
  imports: [RouterOutlet, ProfileCard, JsonPipe],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('tik-talk');

  // inject(ProfileService) — просим Angular выдать экземпляр сервиса.
  // Angular сам создаст ProfileService (если ещё не создан) и передаст его сюда.
  // Внутри сервиса уже есть HttpClient — поэтому здесь про HTTP ничего знать не надо.
  private readonly profileService = inject(ProfileService);

  // signal<unknown[]>([]) — "реактивная" переменная, изначально пустой массив.
  //
  // Почему signal, а не обычное поле: проект работает без zone.js (zoneless режим Angular 22).
  // Angular перерисовывает HTML ТОЛЬКО когда меняется signal.
  // Если написать profiles: unknown[] = [] и потом сделать profiles = data,
  // данные придут, но на экране останется пусто — Angular просто не узнает об изменении.
  //
  // Читается signal со скобками в шаблоне: profiles(), а в коде: profiles()
  protected readonly profiles = signal<unknown[]>([]);

  constructor() {
    // getTestAccounts() возвращает Observable — "поток", данные в котором появятся позже.
    // subscribe(...) — команда "начни запрос и вызови этот колбэк, когда ответ придёт".
    // Без subscribe запрос НЕ выполнится вообще: Observable ленивый.
    this.profileService.getTestAccounts().subscribe({
      // next срабатывает при успешном ответе; val — то, что вернул сервер (массив пользователей)
      next: (val) => {
        // .set() записывает новое значение в signal и сообщает Angular:
        // "перерисуй всё, что от меня зависит". Именно из-за этого HTML обновится сам.
        this.profiles.set(val);
      },

      // error сработает, если сервер недоступен, вернул ошибку (4xx/5xx) или упала сеть.
      // Без этого колбэка ошибка будет молча проглочена, и ты снова увидишь пустой экран.
      error: (err) => {
        console.error('Не удалось загрузить аккаунты с backend-а', err);
      },
    });
  }
}
