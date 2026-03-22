import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('biding');
  images: string[] = [
    'https://t3.ftcdn.net/jpg/18/41/66/32/360_F_1841663276_noPeOWPFCcmGW8kLb9Lh2pZ2muzwtonv.jpg',
    'https://www.waggel.co.uk/cdn-cgi/image/fit=cover,format=auto,width=970,height=400/https://images.ctfassets.net/4cuokmrwdiqv/4YAfyb154ipBlIJt0MfMmU/dbcaa6afd6d93ef3bb05939c4a467c05/what-are-teacup-pomeranians_image-03_2000x1000_17-04-25.jpg',
    'https://nutram.com/cdn/shop/articles/image_5_b0372cca-71b9-469c-9fd3-69380a1ddfaf.jpg?crop=center&height=400&v=1758753051&width=800',
    'https://a-z-animals.com/media/2021/09/Coton-de-Tulear-puppies-1024x535.jpg',
  ];

  currentIndex: number = 0;

  next(): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prev(): void {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
