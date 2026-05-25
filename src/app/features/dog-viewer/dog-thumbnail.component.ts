import { Component, input, output } from '@angular/core';

import { DogImage } from '../../core/dog.model';

@Component({
  selector: 'app-dog-thumbnail',
  imports: [],
  template: `
    <button type="button" class="thumbnail" (click)="selected.emit(dog())">
      <span class="thumbnail__image">
        <img [src]="dog().imageUrl" [alt]="dog().breed" />
      </span>
      <span class="thumbnail__breed">{{ dog().breed }}</span>
    </button>
  `,
  styleUrl: './dog-thumbnail.component.scss',
})
export class DogThumbnailComponent {
  readonly dog = input.required<DogImage>();
  readonly selected = output<DogImage>();
}
