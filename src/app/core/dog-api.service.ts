import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';

import { DogImage } from './dog.model';

interface DogApiSingleResponse {
  message: string;
  status: string;
}

interface DogApiMultipleResponse {
  message: string[];
  status: string;
}

@Injectable({ providedIn: 'root' })
export class DogApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://dog.ceo/api';

  getRandomDog() {
    return this.http
      .get<DogApiSingleResponse>(`${this.baseUrl}/breeds/image/random`)
      .pipe(map((response) => this.toDogImage(response.message)));
  }

  getRandomDogs(count = 10) {
    return this.http
      .get<DogApiMultipleResponse>(`${this.baseUrl}/breeds/image/random/${count}`)
      .pipe(map((response) => response.message.map((imageUrl) => this.toDogImage(imageUrl))));
  }

  private toDogImage(imageUrl: string): DogImage {
    const breedSlug = imageUrl.match(/breeds\/([^/]+)\//)?.[1] ?? 'unknown-breed';
    const breed = breedSlug
      .split('-')
      .reverse()
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');

    return {
      id: imageUrl,
      imageUrl,
      breed,
    };
  }
}
