import { Component } from '@angular/core';

import { DogViewerComponent } from './features/dog-viewer/dog-viewer.component';

@Component({
  selector: 'app-root',
  imports: [DogViewerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
}
