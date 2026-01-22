import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

// TODO: Import your AppStore once implemented
// import { AppStore } from '@store';

@Component({
  selector: 'app-item-detail',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './item-detail.component.html',
  styleUrl: './item-detail.component.css'
})
export class ItemDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // TODO: Inject your store
  // readonly store = inject(AppStore);

  // TODO: Use computed signal from store
  // selectedItem = this.store.selectedItem;

  // Temporary mock data (remove when store is implemented)
  mockItem = {
    id: '1',
    name: 'Task 1',
    description: 'First task description',
    status: 'pending' as 'pending' | 'in-progress' | 'completed'
  };

  editMode = false;
  editName = '';
  editDescription = '';
  editStatus: 'pending' | 'in-progress' | 'completed' = 'pending';

  ngOnInit() {
    const itemId = this.route.snapshot.paramMap.get('id');

    // TODO: Select item in store
    // if (itemId) {
    //   this.store.selectItem(itemId);
    // }

    console.log('TODO: Implement store.selectItem() for id:', itemId);

    // Initialize edit form with current values
    this.resetEditForm();
  }

  resetEditForm() {
    // TODO: Use store's selectedItem
    // const item = this.selectedItem();
    const item = this.mockItem;

    if (item) {
      this.editName = item.name;
      this.editDescription = item.description;
      this.editStatus = item.status;
    }
  }

  toggleEditMode() {
    this.editMode = !this.editMode;
    if (this.editMode) {
      this.resetEditForm();
    }
  }

  saveChanges() {
    // TODO: Update item via store
    // const item = this.selectedItem();
    // if (item) {
    //   this.store.updateItem(item.id, {
    //     name: this.editName,
    //     description: this.editDescription,
    //     status: this.editStatus
    //   });
    // }

    console.log('TODO: Implement store.updateItem()');

    // Temporary: update mock data
    this.mockItem = {
      ...this.mockItem,
      name: this.editName,
      description: this.editDescription,
      status: this.editStatus
    };

    this.editMode = false;
  }

  goBack() {
    // TODO: Clear selection in store
    // this.store.selectItem(null);

    this.router.navigate(['/dashboard']);
  }

  getStatusClass(status: string): string {
    return `status-${status}`;
  }
}
