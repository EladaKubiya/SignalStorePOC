import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

// TODO: Import your AppStore once implemented
// import { AppStore } from '@store';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private router = inject(Router);

  // TODO: Inject your store
  // readonly store = inject(AppStore);

  // TODO: Use computed signals from store
  // filteredItems = this.store.filteredItems;
  // filter = this.store.filter;
  // isLoading = this.store.isLoading;

  // Temporary mock data (remove when store is implemented)
  mockItems = [
    { id: '1', name: 'Task 1', description: 'First task description', status: 'pending' as const },
    { id: '2', name: 'Task 2', description: 'Second task description', status: 'in-progress' as const },
    { id: '3', name: 'Task 3', description: 'Third task description', status: 'completed' as const },
  ];
  filterText = '';

  newItemName = '';

  ngOnInit() {
    // TODO: Load items from store
    // this.store.loadItems();

    console.log('TODO: Implement store.loadItems()');
  }

  onFilterChange(value: string) {
    // TODO: Update filter in store
    // this.store.setFilter(value);

    this.filterText = value;
    console.log('TODO: Implement store filter');
  }

  onSelectItem(itemId: string) {
    // TODO: Select item in store
    // this.store.selectItem(itemId);

    this.router.navigate(['/item', itemId]);
  }

  onAddItem() {
    if (!this.newItemName.trim()) return;

    // TODO: Add item via store
    // this.store.addItem({
    //   name: this.newItemName,
    //   description: 'New item',
    //   status: 'pending'
    // });

    console.log('TODO: Implement store.addItem()');
    this.newItemName = '';
  }

  onRemoveItem(event: Event, itemId: string) {
    event.stopPropagation();

    // TODO: Remove item via store
    // this.store.removeItem(itemId);

    console.log('TODO: Implement store.removeItem()');
  }

  getStatusClass(status: string): string {
    return `status-${status}`;
  }
}
