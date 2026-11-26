import { Component } from '@angular/core';
import { ProfileCard } from './common-ui/profile-card/profile-card';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {

}
