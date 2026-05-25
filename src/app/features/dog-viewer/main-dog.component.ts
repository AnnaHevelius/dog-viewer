import { Component, input, output } from '@angular/core';

import { DogImage } from '../../core/dog.model';

@Component({
  selector: 'app-main-dog',
  imports: [],
  template: `
    <section class="main-dog" aria-label="Selected dog">
      @if (dog()) {
        <div class="image-frame">
          <img [src]="dog()!.imageUrl" [alt]="dog()!.breed" />
        </div>

        <div class="main-dog__details">
          <div>
            <p class="eyebrow">Selected breed</p>
            <h1>{{ dog()!.breed }}</h1>
          </div>

          <button type="button" class="favorite-button" (click)="favorite.emit(dog()!)">
            Add favorite
          </button>
        </div>
      } @else {
        <div class="image-frame image-frame--empty">Loading dog...</div>
      }
    </section>
  `,
  styleUrl: './main-dog.component.scss',
})
export class MainDogComponent {
  readonly dog = input<DogImage | null>(null);
  readonly favorite = output<DogImage>();
}
