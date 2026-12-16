import { Component } from '@angular/core';
import { GifList } from '@gifs/components/gif-list/gif-list';


@Component({
  imports: [GifList],
  selector: 'app-trending-page',
  styleUrl: './trending-page.css',
  templateUrl: './trending-page.html',
})
export default class TrendingPage {}
