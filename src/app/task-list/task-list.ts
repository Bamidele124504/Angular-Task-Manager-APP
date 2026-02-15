import {
  Component,
  OnInit,
  ChangeDetectorRef,
  NgZone
} from '@angular/core';

import { TaskService, Task } from '../services/task';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CapitalizePipe } from '../pipes/capitalize-pipe';
import { Highlight } from '../directives/highlight';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    CapitalizePipe,
    Highlight
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {

  tasks: Task[] = [];

  newTask: Task = {
    id: 0,
    title: '',
    description: '',
    priority: 'low',
    dueDate: '',
    createdAt: '',
    completed: false
  };

  constructor(
    private taskService: TaskService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {

    console.log("Component initialized");

    // Load local tasks
    this.tasks = [...this.taskService.getTasks()];

    // Fetch API tasks
    this.taskService.fetchAndConvertTasks().subscribe({

      next: (apiTasks) => {

        console.log("API tasks received:", apiTasks);

        // Run inside Angular zone
        this.zone.run(() => {

          this.tasks.push(...apiTasks);

          // Force UI refresh AFTER update
          setTimeout(() => {
            this.cdr.detectChanges();
          });

        });

      },

      error: (err) => {
        console.error("API error:", err);
      }

    });

  }

  addTask(): void {

    this.newTask.id = this.tasks.length + 1;

    this.newTask.createdAt = new Date().toISOString();

    this.tasks.push({ ...this.newTask });

    this.newTask = {
      id: 0,
      title: '',
      description: '',
      priority: 'low',
      dueDate: '',
      createdAt: '',
      completed: false
    
    };

    

    setTimeout(() => {
      this.cdr.detectChanges();
    });

  }

  toggleCompleted(task: Task): void {
    task.completed = !task.completed;
  }
  deleteTask(taskId: number): void {
    this.tasks = this.tasks.filter(task => task.id !== taskId);
  }
  

}
