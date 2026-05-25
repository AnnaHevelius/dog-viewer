import { Component, input, output } from '@angular/core';

import { DogImage } from '../../core/dog.model';
import { DogThumbnailComponent } from './dog-thumbnail.component';

@Component({
  selector: 'app-dog-grid',
  imports: [DogThumbnailComponent],
  template: `
    <section class="dog-grid" aria-label="Random dogs">
      @for (dog of dogs(); track dog.id) {
        <app-dog-thumbnail [dog]="dog" (selected)="selected.emit($event)" />
      }
    </section>
  `,
  styleUrl: './dog-grid.component.scss',
})
export class DogGridComponent {
  readonly dogs = input.required<DogImage[]>();
  readonly selected = output<DogImage>();
}
