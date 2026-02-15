import { Routes } from '@angular/router';
import { Home } from './home/home';
import { TaskList} from './task-list/task-list';
import { TaskDetail } from './task-detail/task-detail';
export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'tasks',
    component: TaskList
  },

  {
    path: 'tasks/:id',
    component: TaskDetail
  },
];
