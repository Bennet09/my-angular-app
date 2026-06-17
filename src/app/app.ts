import { Component } from '@angular/core';
import { PrizePage } from './prize-page/prize-page';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PrizePage],
  template: `<app-prize-page></app-prize-page>`
})
export class App {}