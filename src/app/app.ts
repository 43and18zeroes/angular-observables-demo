import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';
import { User } from './user';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular-observables-demo');

  users$!: Observable<User[]>;

  constructor(private userService: User) {}

  ngOnInit() {
    this.users$ = this.userService.getUsers();
  }
}
