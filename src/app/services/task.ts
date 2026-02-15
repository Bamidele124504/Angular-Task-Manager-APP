import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Task {
  id: number;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  createdAt: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {

  // API URL
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos';

  constructor(private http: HttpClient) {}

  
  private tasks: Task[] = [

    {
      id: 1,
      title: 'Learn Angular',
      description: 'Study Angular basics',
      priority: 'high',
      dueDate: '2026-03-01',
      createdAt: '2026-02-15',
      completed: false,
    },

    {
      id: 2,
      title: 'Build Task App',
      description: 'Create task manager project',
      priority: 'medium',
      dueDate: '2026-03-10',
      createdAt: '2026-02-15',
      completed: false,
    }

  ];

  // Get local tasks
  getTasks(): Task[] {
    return this.tasks;
  }

  // Add new task
  addTask(task: Task): void {
    this.tasks.push(task);
  }

  // Get single task by id
  getTaskById(id: number): Task | undefined {
    return this.tasks.find(task => task.id === id);
  }

  // Fetch tasks from API
  fetchTasks(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  fetchAndConvertTasks(): Observable<Task[]> {

    return this.http.get<any[]>(this.apiUrl).pipe(
  
      map((apiTasks) =>
  
        apiTasks.slice(0, 5).map((apiTask) => ({
  
          id: apiTask.id,
  
          title: apiTask.title,
  
          description: apiTask.completed
            ? 'This task is completed'
            : 'This task is not completed',
  
          priority: apiTask.completed ? 'low' : 'high',
  
          dueDate: new Date().toISOString().split('T')[0],
  
          createdAt: new Date().toISOString(),
          completed: apiTask.completed
  
        }))
  
      )
  
    );
  
  }
  
  

}
