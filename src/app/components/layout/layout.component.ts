import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';

// TODO: Import your AppStore once implemented
// import { AppStore } from '@store';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  // TODO: Inject your store
  // readonly store = inject(AppStore);

  // TODO: Use signal from store
  // sidebarCollapsed = this.store.sidebarCollapsed;
  // theme = this.store.theme;

  // Temporary mock state (remove when store is implemented)
  sidebarCollapsed = false;
}
