import { Component, signal, inject, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { AuthService } from '../../../core/services/auth.service';

interface MenuItem {
  label: string;
  path: string;
  icon: SafeHtml;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="h-full bg-white border-r border-slate-200 flex flex-col">

      <!-- Logo / Brand -->
      <div class="px-6 py-5 border-b border-slate-100">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"/>
            </svg>
          </div>
          <span class="text-lg font-bold text-slate-800 tracking-tight">TicketApp</span>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 px-3 py-4 space-y-1">
        @for (item of filteredMenuItems(); track item.path) {
          <a
            [routerLink]="item.path"
            routerLinkActive="bg-blue-50 text-blue-700 border-blue-200"
            [routerLinkActiveOptions]="{ exact: false }"
            class="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium
                   text-slate-600 border border-transparent
                   hover:bg-slate-50 hover:text-slate-900
                   transition-all duration-200 group cursor-pointer">
            <span
              class="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200
                     bg-slate-100 text-slate-500
                     group-[.bg-blue-50]:bg-blue-100 group-[.bg-blue-50]:text-blue-600"
              [innerHTML]="item.icon">
            </span>
            <span>{{ item.label }}</span>
          </a>
        }
      </nav>

      <!-- Logout -->
      <div class="px-3 py-4 border-t border-slate-100">
        <button
          id="logout-btn"
          (click)="onLogout()"
          class="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium
                 text-slate-500 border border-transparent
                 hover:bg-red-50 hover:text-red-600 hover:border-red-100
                 transition-all duration-200 group cursor-pointer">
          <span class="w-8 h-8 rounded-lg flex items-center justify-center bg-slate-100 text-slate-400
                       group-hover:bg-red-100 group-hover:text-red-500 transition-colors duration-200">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
          </span>
          <span>Cerrar Sesión</span>
        </button>
      </div>

      <!-- User info -->
      @if (authService.currentUser(); as user) {
        <div class="px-4 py-4 border-t border-slate-100 bg-slate-50/50">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
              <span class="text-sm font-bold text-white uppercase">{{ user.name.charAt(0) }}</span>
            </div>
            <div class="min-w-0">
              <p class="text-sm font-bold text-slate-800 truncate">{{ user.name }}</p>
              <p class="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{{ user.profile?.name }}</p>
            </div>
          </div>
        </div>
      }

    </aside>
  `,
})
export class Sidebar {
  readonly authService = inject(AuthService);
  private sanitizer = inject(DomSanitizer);

  readonly isCollapsed = signal(false);

  toggleSidebar(): void {
    this.isCollapsed.set(!this.isCollapsed());
  }

  readonly menuItems: MenuItem[] = [
    {
      label: 'Tickets',
      path: '/tickets',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" class="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"/>
            </svg>`),
    },
    {
      label: 'Perfiles',
      path: '/profiles',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" class="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>`),
    },
    {
      label: 'Módulos',
      path: '/modules',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" class="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>`),
    },
    {
      label: 'Opciones',
      path: '/options',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg xmlns="http://www.w3.org/2000/svg" class="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>`),
    },
  ];

  filteredMenuItems = computed(() => {
    const role = this.authService.userRole();
    if (role === 'CLIENTE') {
      return this.menuItems.filter(item => item.label === 'Tickets');
    }
    return this.menuItems;
  });

  onLogout(): void {
    this.authService.logout();
  }
}