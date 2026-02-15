import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TaskService, Task } from '../services/task';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css'
})
export class TaskDetail {

  task?: Task;

  constructor(
    private route: ActivatedRoute,
    private taskService: TaskService
  ) {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    const tasks = this.taskService.getTasks();

    this.task = tasks.find(task => task.id === id);

  }

}
