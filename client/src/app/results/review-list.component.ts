import { Component, input } from '@angular/core';
import { Item } from '../models';

@Component({
  selector: 'app-review-list',
  standalone: true,
  template: `
    <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div class="mb-5">
        <h2 class="text-lg font-bold text-slate-900">Request review</h2>
        <p class="mt-1 text-sm text-slate-500">What the request says, and what still needs clarity.</p>
      </div>

      <ul class="space-y-3">
        @for (item of items(); track $index) {
          <li class="rounded-xl border border-slate-200 p-4">
            <div class="flex flex-wrap items-center gap-2">
              <span
                class="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold"
                [class.bg-emerald-100]="item.label === 'confirmed'"
                [class.text-emerald-800]="item.label === 'confirmed'"
                [class.bg-amber-100]="item.label === 'unclear'"
                [class.text-amber-900]="item.label === 'unclear'"
                [class.bg-slate-100]="item.label === 'missing'"
                [class.text-slate-700]="item.label === 'missing'"
              >
                {{ item.label === 'confirmed' ? 'Confirmed' : item.label === 'unclear' ? 'Unclear' : 'Missing' }}
              </span>
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {{ item.category }}
              </span>
            </div>
            <p class="mt-2 text-sm leading-6 text-slate-800">{{ item.text }}</p>
            @if (item.label !== 'missing' && item.quote) {
              <blockquote
                class="mt-3 border-l-2 border-indigo-200 bg-indigo-50/60 px-3 py-2 text-sm italic leading-6 text-slate-600"
              >
                “{{ item.quote }}”
              </blockquote>
            }
          </li>
        }
      </ul>
    </section>
  `,
})
export class ReviewListComponent {
  readonly items = input.required<Item[]>();
}
