import { Component, inject } from '@angular/core';
import { ProfileCard } from '../../common-ui/profile-card/profile-card';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProfileService } from '../../data/services/profile.service';
import { Profile } from '../../data/interfaces/profile.interface';

@Component({
  imports: [ProfileCard],
  selector: 'app-search-page',
  styleUrl: './search-page.scss',
  templateUrl: './search-page.html',
})
export class SearchPage {
  profileService = inject(ProfileService);

  profiles = toSignal(this.profileService.getTestAccounts(), {
    initialValue: [] as Profile[],
  });
}
