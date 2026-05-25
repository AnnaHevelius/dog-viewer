import { Component, input, output } from '@angular/core';

import { DogImage } from '../../core/dog.model';

@Component({
  selector: 'app-favorites-list',
  imports: [],
  template: `
    <aside class="favorites" aria-label="Favorite dogs">
      <h2>Favorites</h2>

      @if (favorites().length) {
        <ul>
          @for (dog of favorites(); track dog.id) {
            <li>
              <button type="button" class="favorite-item" (click)="selected.emit(dog)">
                <img [src]="dog.imageUrl" [alt]="dog.breed" />
                <span>{{ dog.breed }}</span>
              </button>

              <button
                type="button"
                class="remove-button"
                [attr.aria-label]="'Remove ' + dog.breed + ' from favorites'"
                (click)="removed.emit(dog)"
              >
                Remove
              </button>
            </li>
          }
        </ul>
      } @else {
        <p class="empty-state">No favorites yet.</p>
      }
    </aside>
  `,
  styleUrl: './favorites-list.component.scss',
})
export class FavoritesListComponent {
  readonly favorites = input.required<DogImage[]>();
  readonly selected = output<DogImage>();
  readonly removed = output<DogImage>();
}
