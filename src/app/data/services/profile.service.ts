import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Profile } from '../interfaces/profile.interface';

@Service()
export class ProfileService {
  private readonly http = inject(HttpClient);

  private readonly baseApiUrl = 'http://localhost:8000/yt-course';

  getTestAccounts(): Observable<Profile[]> {
    return this.http.get<Profile[]>(`${this.baseApiUrl}/account/test_accounts`);
  }
}
