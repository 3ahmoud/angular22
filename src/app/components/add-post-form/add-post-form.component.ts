import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-post-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <form (ngSubmit)="submitPost()" #form="ngForm">
      <input type="text" [(ngModel)]="title" name="title" placeholder="Title" required>
      <textarea [(ngModel)]="content" name="content" placeholder="Content" required></textarea>
      <input type="text" [(ngModel)]="userId" name="userId" placeholder="User ID" required>
      <button type="submit" [disabled]="form.invalid">Add</button>
    </form>
  `
})
export class AddPostFormComponent {
  @Output() postCreated = new EventEmitter<{ title: string; content: string; userId: string; date: string }>();

  title = '';
  content = '';
  userId = '';

  submitPost() {
    const date = new Date().toLocaleDateString();
    this.postCreated.emit({ title: this.title, content: this.content, userId: this.userId, date });
    this.title = '';
    this.content = '';
    this.userId = '';
  }
}