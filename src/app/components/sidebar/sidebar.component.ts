import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

// TODO: Import your AppStore once implemented
// import { AppStore } from '@store';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  private router = inject(Router);

  // TODO: Inject your store
  // readonly store = inject(AppStore);

  // TODO: Use signals from store
  // sidebarCollapsed = this.store.sidebarCollapsed;
  // currentUser = this.store.currentUser;
  // theme = this.store.theme;

  // Temporary mock state (remove when store is implemented)
  sidebarCollapsed = false;
  mockUser = { id: '1', username: 'demo_user', email: 'demo@example.com' };

  toggleSidebar() {
    // TODO: Toggle via store
    // this.store.toggleSidebar();

    this.sidebarCollapsed = !this.sidebarCollapsed;
    console.log('TODO: Implement store.toggleSidebar()');
  }

  toggleTheme() {
    // TODO: Toggle theme via store
    // const newTheme = this.store.theme() === 'light' ? 'dark' : 'light';
    // this.store.setTheme(newTheme);

    console.log('TODO: Implement store.setTheme()');
  }

  logout() {
    // TODO: Logout via store
    // this.store.logout();

    console.log('TODO: Implement store.logout()');
    this.router.navigate(['/login']);
  }
}
