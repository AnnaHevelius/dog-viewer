# Dog Viewer

Angular implementation of a frontend coding exercise that displays random dog images from the Dog API.

## Features

- Displays a selected random dog image with its breed.
- Shows 10 random dog thumbnails.
- Lets users select a thumbnail as the main image.
- Smoothly enlarges thumbnails on hover.
- Lets users add, select, and remove favorites.
- Uses a responsive layout for desktop and mobile.

## API

This app uses the public Dog API:

- `https://dog.ceo/api/breeds/image/random`
- `https://dog.ceo/api/breeds/image/random/10`

## Run Locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

## Build

```bash
npm run build
```

The production build is written to `dist/dog-viewer`.
