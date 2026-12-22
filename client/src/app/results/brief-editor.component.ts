import { Component, input, output } from '@angular/core';
import { Brief, BriefField } from '../models';

@Component({
  selector: 'app-brief-editor',
  standalone: true,
  template: `
    <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div class="mb-5">
        <h2 class="text-lg font-bold text-slate-900">Draft brief</h2>
        <p class="mt-1 text-sm text-slate-500">
          Suggested by AI. Edit any field, then tick it once you have confirmed it with the client.
        </p>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        @for (field of brief(); track field.key) {
          <div class="block">
            <div class="mb-1.5 flex items-center justify-between gap-2">
              <label
                class="text-xs font-semibold uppercase tracking-wide text-slate-500"
                [attr.for]="'brief-' + field.key"
              >
                {{ field.label }}
              </label>
              <span
                class="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase"
                [class.bg-emerald-100]="field.aiStatus === 'confirmed'"
                [class.text-emerald-800]="field.aiStatus === 'confirmed'"
                [class.bg-amber-100]="field.aiStatus === 'unclear'"
                [class.text-amber-800]="field.aiStatus === 'unclear'"
                [class.bg-slate-100]="field.aiStatus === 'missing'"
                [class.text-slate-600]="field.aiStatus === 'missing'"
              >
                AI: {{ field.aiStatus }}
              </span>
            </div>

            <input
              type="text"
              [id]="'brief-' + field.key"
              [value]="field.value"
              (input)="editValue(field.key, $event)"
              placeholder="To be confirmed"
              class="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            />

            <label class="mt-2 flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                [checked]="field.confirmed"
                [disabled]="!field.value.trim()"
                (change)="toggleConfirmed(field.key, $event)"
                class="size-4 rounded border-slate-300"
              />
              Mark as confirmed
            </label>
          </div>
        }
      </div>
    </section>
  `,
})
export class BriefEditorComponent {
  readonly brief = input.required<Brief>();
  readonly briefChange = output<Brief>();

  editValue(key: string, event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    const value = target.value;
    this.update(key, (field) => ({
      ...field,
      value,
      // clearing the value also clears the user's confirmation
      confirmed: value.trim() ? field.confirmed : false,
    }));
  }

  toggleConfirmed(key: string, event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    const confirmed = target.checked;
    this.update(key, (field) => ({ ...field, confirmed }));
  }

  private update(key: string, change: (field: BriefField) => BriefField): void {
    this.briefChange.emit(this.brief().map((f) => (f.key === key ? change(f) : f)));
  }
}