import { Component, OnInit, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';

import { DogApiService } from '../../core/dog-api.service';
import { DogImage } from '../../core/dog.model';
import { DogGridComponent } from './dog-grid.component';
import { FavoritesListComponent } from './favorites-list.component';
import { MainDogComponent } from './main-dog.component';

@Component({
  selector: 'app-dog-viewer',
  imports: [DogGridComponent, FavoritesListComponent, MainDogComponent],
  template: `
    <main class="viewer-shell">
      <section class="content">
        <app-main-dog [dog]="mainDog()" (favorite)="addFavorite($event)" />

        @if (loading()) {
          <p class="status">Loading random dogs...</p>
        } @else if (error()) {
          <p class="status status--error">{{ error() }}</p>
        } @else {
          <app-dog-grid [dogs]="dogs()" (selected)="selectDog($event)" />
        }
      </section>

      <app-favorites-list
        [favorites]="favorites()"
        (selected)="selectDog($event)"
        (removed)="removeFavorite($event)"
      />
    </main>
  `,
  styleUrl: './dog-viewer.component.scss',
})
export class DogViewerComponent implements OnInit {
  private readonly dogApi = inject(DogApiService);

  readonly mainDog = signal<DogImage | null>(null);
  readonly dogs = signal<DogImage[]>([]);
  readonly favorites = signal<DogImage[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  ngOnInit() {
    forkJoin({
      mainDog: this.dogApi.getRandomDog(),
      dogs: this.dogApi.getRandomDogs(10),
    }).subscribe({
      next: ({ mainDog, dogs }) => {
        this.mainDog.set(mainDog);
        this.dogs.set(dogs);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load dogs. Please refresh and try again.');
        this.loading.set(false);
      },
    });
  }

  selectDog(dog: DogImage) {
    this.mainDog.set(dog);
  }

  addFavorite(dog: DogImage) {
    this.favorites.update((favorites) => {
      if (favorites.some((favorite) => favorite.id === dog.id)) {
        return favorites;
      }

      return [dog, ...favorites];
    });
  }

  removeFavorite(dog: DogImage) {
    this.favorites.update((favorites) => favorites.filter((favorite) => favorite.id !== dog.id));
  }
}
