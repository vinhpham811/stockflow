import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    // Lazy load: chỉ tải code của trang khi người dùng vào trang đó
    loadComponent:()=>
      import('./features/system-status/system-status.component'). then((m)=> m.SystemStatusComponent)
  },
  {
    path: '**', redirectTo: ''
  }
];
