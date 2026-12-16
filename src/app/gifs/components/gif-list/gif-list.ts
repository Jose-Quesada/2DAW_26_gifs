import { Component } from '@angular/core';
import { GifListItem } from './gif-list-item/gif-list-item';

@Component({
  imports: [GifListItem],
  selector: 'gif-list',
  styleUrl: './gif-list.css',
  templateUrl: './gif-list.html',
})
export class GifList {}
