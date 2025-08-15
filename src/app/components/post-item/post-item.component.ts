import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="post">
      <h2>{{ title }}</h2>
      <p>{{ content }}</p>
      <small>📅 {{ date }}</small>
      <div>
        ❤ {{ likes }}
        <button (click)="likeClicked.emit()">Like</button>
      </div>
    </div>
  `
})
export class PostItemComponent {
  @Input() title!: string;
  @Input() content!: string;
  @Input() date!: string;
  @Input() likes!: number;

  @Output() likeClicked = new EventEmitter<void>();
}