import { Component, input, output } from '@angular/core';

export interface ChecklistEntry {
  id: number;
  text: string;
  checked: boolean;
}

@Component({
  selector: 'app-checklist-editor',
  standalone: true,
  template: `
    <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div class="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 class="text-lg font-bold text-slate-900">Checklist</h2>
          <p class="mt-1 text-sm text-slate-500">Add, rename, complete, or remove items.</p>
        </div>
        <button
          type="button"
          class="shrink-0 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          (click)="addItem()"
        >
          Add item
        </button>
      </div>

      @if (items().length) {
        <ul class="space-y-2">
          @for (item of items(); track item.id; let index = $index) {
            <li class="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
              <input
                type="checkbox"
                [checked]="item.checked"
                [attr.aria-label]="'Mark checklist item ' + (index + 1) + ' complete'"
                class="size-4 shrink-0 accent-indigo-600"
                (change)="toggleItem(item.id, $event)"
              />
              <input
                type="text"
                [value]="item.text"
                [attr.aria-label]="'Checklist item ' + (index + 1)"
                [class.text-slate-400]="item.checked"
                [class.line-through]="item.checked"
                class="min-w-0 flex-1 border-0 bg-transparent py-1 text-sm text-slate-800 outline-none focus:ring-0"
                (input)="renameItem(item.id, $event)"
              />
              <button
                type="button"
                [attr.aria-label]="'Remove checklist item ' + (index + 1)"
                class="flex size-8 shrink-0 items-center justify-center rounded-md text-lg text-slate-400 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                (click)="removeItem(item.id)"
              >
                <span aria-hidden="true">×</span>
              </button>
            </li>
          }
        </ul>
      } @else {
        <p class="rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-500">
          Your checklist is empty. Add an item to get started.
        </p>
      }
    </section>
  `,
})
export class ChecklistEditorComponent {
  readonly items = input.required<ChecklistEntry[]>();
  readonly itemsChange = output<ChecklistEntry[]>();

  addItem(): void {
    const items = this.items();
    const id = items.reduce((largest, item) => Math.max(largest, item.id), 0) + 1;
    this.itemsChange.emit([...items, { id, text: '', checked: false }]);
  }

  toggleItem(id: number, event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    this.itemsChange.emit(
      this.items().map((item) => (item.id === id ? { ...item, checked: target.checked } : item)),
    );
  }

  renameItem(id: number, event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    this.itemsChange.emit(
      this.items().map((item) => (item.id === id ? { ...item, text: target.value } : item)),
    );
  }

  removeItem(id: number): void {
    this.itemsChange.emit(this.items().filter((item) => item.id !== id));
  }
}
