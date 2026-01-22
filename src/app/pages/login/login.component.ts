import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

// TODO: Import your AppStore once implemented
// import { AppStore } from '@store';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private router = inject(Router);

  // TODO: Inject your store
  // readonly store = inject(AppStore);

  username = '';
  password = '';

  // TODO: Uncomment when store is ready
  // isLoading = this.store.isLoading;

  async onLogin() {
    if (!this.username || !this.password) {
      return;
    }

    // TODO: Replace with store.login() call
    // await this.store.login(this.username, this.password);
    // if (this.store.isLoggedIn()) {
    //   this.router.navigate(['/dashboard']);
    // }

    // Temporary: direct navigation (remove when store is implemented)
    console.log('TODO: Implement store.login()');
    alert('Implement the store first! Check the console for guidance.');
  }
}
