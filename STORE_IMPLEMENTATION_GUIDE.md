# Signal Store Implementation Guide

This guide walks you through implementing the NgRx Signal Store for this POC.

## Store Structure

```
src/app/store/
├── index.ts                    # Public API (already created)
├── app.store.ts                # Main store composition
│
├── auth/
│   ├── index.ts
│   ├── auth.state.ts           # Initial state
│   ├── auth.feature.ts         # signalStoreFeature
│   └── auth.models.ts          # User interface
│
├── items/
│   ├── index.ts
│   ├── items.state.ts          # Initial state
│   ├── items.feature.ts        # signalStoreFeature
│   ├── items.models.ts         # Item interface
│   └── items.helpers.ts        # Mock data & utilities
│
└── ui/
    ├── index.ts
    ├── ui.state.ts             # Initial state
    └── ui.feature.ts           # signalStoreFeature
```

---

## Step 1: Auth Feature

### 1.1 Create `auth/auth.models.ts`

```typescript
export interface User {
  id: string;
  username: string;
  email: string;
}
```

### 1.2 Create `auth/auth.state.ts`

```typescript
import { User } from './auth.models';

export interface AuthState {
  currentUser: User | null;
  isLoading: boolean;
}

export const initialAuthState: AuthState = {
  currentUser: null,
  isLoading: false,
};
```

### 1.3 Create `auth/auth.feature.ts`

```typescript
import { computed } from '@angular/core';
import { signalStoreFeature, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { AuthState, initialAuthState } from './auth.state';

export function withAuthFeature() {
  return signalStoreFeature(
    withState<AuthState>(initialAuthState),

    withComputed((state) => ({
      isLoggedIn: computed(() => state.currentUser() !== null),
    })),

    withMethods((store) => ({
      async login(username: string, password: string): Promise<void> {
        patchState(store, { isLoading: true });

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock successful login
        patchState(store, {
          currentUser: {
            id: '1',
            username,
            email: `${username}@example.com`,
          },
          isLoading: false,
        });
      },

      logout(): void {
        patchState(store, {
          currentUser: null,
        });
      },
    }))
  );
}
```

### 1.4 Create `auth/index.ts`

```typescript
export * from './auth.models';
export * from './auth.state';
export * from './auth.feature';
```

---

## Step 2: Items Feature

### 2.1 Create `items/items.models.ts`

```typescript
export interface Item {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
}

export type NewItem = Omit<Item, 'id'>;
```

### 2.2 Create `items/items.helpers.ts`

```typescript
import { Item } from './items.models';

export const MOCK_ITEMS: Item[] = [
  { id: '1', name: 'Learn Signal Store', description: 'Understand withState, withComputed, withMethods', status: 'in-progress' },
  { id: '2', name: 'Build POC App', description: 'Create login, dashboard, and detail views', status: 'pending' },
  { id: '3', name: 'Implement Features', description: 'Add auth, items, and UI features', status: 'pending' },
  { id: '4', name: 'Test Store', description: 'Verify all state mutations work correctly', status: 'pending' },
  { id: '5', name: 'Review Code', description: 'Clean up and document the implementation', status: 'completed' },
];

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}
```

### 2.3 Create `items/items.state.ts`

```typescript
import { Item } from './items.models';

export interface ItemsState {
  items: Item[];
  selectedItemId: string | null;
  filter: string;
  isLoading: boolean;
}

export const initialItemsState: ItemsState = {
  items: [],
  selectedItemId: null,
  filter: '',
  isLoading: false,
};
```

### 2.4 Create `items/items.feature.ts`

```typescript
import { computed } from '@angular/core';
import { signalStoreFeature, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { ItemsState, initialItemsState } from './items.state';
import { NewItem } from './items.models';
import { MOCK_ITEMS, generateId } from './items.helpers';

export function withItemsFeature() {
  return signalStoreFeature(
    withState<ItemsState>(initialItemsState),

    withComputed((state) => ({
      filteredItems: computed(() => {
        const items = state.items();
        const filter = state.filter().toLowerCase();

        if (!filter) return items;

        return items.filter(item =>
          item.name.toLowerCase().includes(filter) ||
          item.description.toLowerCase().includes(filter)
        );
      }),

      selectedItem: computed(() => {
        const id = state.selectedItemId();
        if (!id) return null;
        return state.items().find(item => item.id === id) ?? null;
      }),
    })),

    withMethods((store) => ({
      async loadItems(): Promise<void> {
        patchState(store, { isLoading: true });

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));

        patchState(store, {
          items: MOCK_ITEMS,
          isLoading: false,
        });
      },

      selectItem(itemId: string | null): void {
        patchState(store, { selectedItemId: itemId });
      },

      setFilter(filter: string): void {
        patchState(store, { filter });
      },

      addItem(newItem: NewItem): void {
        const item = { ...newItem, id: generateId() };
        patchState(store, {
          items: [...store.items(), item],
        });
      },

      removeItem(itemId: string): void {
        patchState(store, {
          items: store.items().filter(item => item.id !== itemId),
        });
      },

      updateItem(itemId: string, updates: Partial<NewItem>): void {
        patchState(store, {
          items: store.items().map(item =>
            item.id === itemId ? { ...item, ...updates } : item
          ),
        });
      },
    }))
  );
}
```

### 2.5 Create `items/index.ts`

```typescript
export * from './items.models';
export * from './items.state';
export * from './items.feature';
export * from './items.helpers';
```

---

## Step 3: UI Feature

### 3.1 Create `ui/ui.state.ts`

```typescript
export interface UIState {
  sidebarCollapsed: boolean;
  theme: 'light' | 'dark';
}

export const initialUIState: UIState = {
  sidebarCollapsed: false,
  theme: 'light',
};
```

### 3.2 Create `ui/ui.feature.ts`

```typescript
import { signalStoreFeature, withState, withMethods, patchState } from '@ngrx/signals';
import { UIState, initialUIState } from './ui.state';

export function withUIFeature() {
  return signalStoreFeature(
    withState<UIState>(initialUIState),

    withMethods((store) => ({
      toggleSidebar(): void {
        patchState(store, {
          sidebarCollapsed: !store.sidebarCollapsed(),
        });
      },

      setTheme(theme: 'light' | 'dark'): void {
        patchState(store, { theme });
      },
    }))
  );
}
```

### 3.3 Create `ui/index.ts`

```typescript
export * from './ui.state';
export * from './ui.feature';
```

---

## Step 4: Compose the Main Store

### 4.1 Create `app.store.ts`

```typescript
import { signalStore } from '@ngrx/signals';
import { withAuthFeature } from './auth';
import { withItemsFeature } from './items';
import { withUIFeature } from './ui';

export const AppStore = signalStore(
  { providedIn: 'root' },
  withAuthFeature(),
  withItemsFeature(),
  withUIFeature()
);
```

### 4.2 Update `store/index.ts`

```typescript
export { AppStore } from './app.store';
export * from './auth';
export * from './items';
export * from './ui';
```

---

## Step 5: Wire Up Components

After implementing the store, uncomment the TODO sections in each component:

### Login Component (`pages/login/login.component.ts`)
- Import and inject `AppStore`
- Use `store.login()` and `store.isLoggedIn()`
- Navigate to dashboard on successful login

### Dashboard Component (`pages/dashboard/dashboard.component.ts`)
- Import and inject `AppStore`
- Call `store.loadItems()` in `ngOnInit`
- Use `store.filteredItems()` in template
- Wire up `addItem()`, `removeItem()`, `setFilter()`

### Item Detail Component (`pages/item-detail/item-detail.component.ts`)
- Import and inject `AppStore`
- Use `store.selectItem()` and `store.selectedItem()`
- Wire up `updateItem()`

### Sidebar Component (`components/sidebar/sidebar.component.ts`)
- Import and inject `AppStore`
- Use `store.sidebarCollapsed()`, `store.currentUser()`, `store.theme()`
- Wire up `toggleSidebar()`, `setTheme()`, `logout()`

### Layout Component (`components/layout/layout.component.ts`)
- Import and inject `AppStore`
- Use `store.sidebarCollapsed()` for layout adjustments
- Use `store.theme()` for theme class binding

### Auth Guard (`guards/auth.guard.ts`)
- Import and inject `AppStore`
- Check `store.isLoggedIn()` and redirect if not authenticated

---

## Key Concepts Demonstrated

1. **`withState()`** - Defines initial state for each feature
2. **`withComputed()`** - Creates derived state (filteredItems, isLoggedIn, selectedItem)
3. **`withMethods()`** - Defines state mutations using `patchState()`
4. **`signalStoreFeature()`** - Composes features into reusable units
5. **`signalStore()`** - Creates the final store by composing features
6. **`providedIn: 'root'`** - Makes the store a singleton service

---

## Running the App

```bash
npm start
```

Then navigate to `http://localhost:4200`

---

## Testing Your Implementation

1. **Login Flow**: Enter any username/password, verify redirect to dashboard
2. **Items List**: Verify items load, filter works, add/remove items work
3. **Item Detail**: Click an item, verify details show, edit and save
4. **Sidebar**: Toggle collapse, verify layout adjusts
5. **Logout**: Click logout, verify redirect to login
