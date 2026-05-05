import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, Sidebar],
  template: `
    <div class="flex h-screen bg-slate-50">
      <!-- Sidebar: 20% -->
      <app-sidebar class="w-[20%] min-w-[220px] max-w-[280px] flex-shrink-0" />

      <!-- Content: 80% -->
      <main class="flex-1 overflow-y-auto">
        <router-outlet />
      </main>
    </div>
  `,
})
export class Layout {}
