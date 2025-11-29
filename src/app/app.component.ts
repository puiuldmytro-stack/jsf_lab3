import { Component } from '@angular/core';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Todo App';
  todos: Todo[] = [];
  newTodoText: string = '';
  private nextId: number = 1;

  get itemCount(): number {
    return this.todos.length;
  }

  get uncheckedCount(): number {
    return this.todos.filter(todo => !todo.completed).length;
  }

  addTodo(): void {
    const text = this.newTodoText.trim();
    if (text) {
      this.todos.push({
        id: this.nextId++,
        text: text,
        completed: false
      });
      this.newTodoText = '';
    }
  }

  deleteTodo(id: number): void {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }

  toggleTodo(id: number): void {
    const todo = this.todos.find(todo => todo.id === id);
    if (todo) {
      todo.completed = !todo.completed;
    }
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.addTodo();
    }
  }
}