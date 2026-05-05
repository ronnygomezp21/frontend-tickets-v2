import { Component, inject, OnInit } from '@angular/core';
import { ProfileStore } from '../store/profile.store';

@Component({
  selector: 'app-profile-list',
  standalone: true,
  imports: [],
  templateUrl: './profile-list.html',
  styleUrl: './profile-list.scss',
})
export class ProfileList implements OnInit {
  readonly store = inject(ProfileStore);

  ngOnInit(): void {
    this.store.loadProfiles();
  }

  onDelete(id: string): void {
    if (confirm('¿Estás seguro de eliminar este perfil?')) {
      this.store.removeProfile(id);
    }
  }

  onEdit(id: string): void {
    console.log('Editar perfil:', id);
    // Futura navegación al formulario de edición
  }

  truncateId(id: string): string {
    return id.substring(0, 8) + '...';
  }
}
