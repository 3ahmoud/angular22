import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostItemComponent } from '../post-item/post-item.component';
import { AddPostFormComponent } from '../add-post-form/add-post-form.component';

interface Post {
  id: number;
  title: string;
  content: string;
  userId: string;
  date: string;
  likes: number;
}

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule, PostItemComponent, AddPostFormComponent],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.css'
})
export class PostsComponent {
  posts: Post[] = [];
  showForm = false;

  toggleForm() {
    this.showForm = !this.showForm;
  }

  addPost(post: Omit<Post, 'id' | 'likes'>) {
    this.posts.push({
      id: Date.now(),
      likes: 0,
      ...post
    });
    this.showForm = false;
  }

  likePost(id: number) {
    const post = this.posts.find(p => p.id === id);
    if (post) post.likes++;
  }
}