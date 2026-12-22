import { Component, input, output } from '@angular/core';
import { Question } from '../models';

@Component({
  selector: 'app-questions-editor',
  standalone: true,
  template: `
    <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div class="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 class="text-lg font-bold text-slate-900">Questions for the client</h2>
          <p class="mt-1 text-sm text-slate-500">Edit these before sharing them.</p>
        </div>
        <div class="flex items-center gap-2">
          @if (copied()) {
            <span class="text-xs font-medium text-emerald-700" role="status">Copied</span>
          }
          <button
            type="button"
            class="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
            [disabled]="questions().length === 0"
            (click)="copyQuestions.emit()"
          >
            Copy questions
          </button>
        </div>
      </div>

      @if (questions().length) {
        <ol class="space-y-3">
          @for (question of questions(); track $index) {
            <li class="flex items-start gap-3">
              <span
                class="mt-2 flex size-7 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-700"
                aria-hidden="true"
              >
                {{ $index + 1 }}
              </span>
              <label class="sr-only" [for]="'question-' + $index">Question {{ $index + 1 }}</label>
              <input
                [id]="'question-' + $index"
                type="text"
                [value]="question.text"
                (input)="editQuestion($index, $event)"
                class="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              />
            </li>
          }
        </ol>
      } @else {
        <p class="rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-500">
          No client questions are needed yet.
        </p>
      }
    </section>
  `,
})
export class QuestionsEditorComponent {
  readonly questions = input.required<Question[]>();
  readonly copied = input(false);
  readonly questionsChange = output<Question[]>();
  readonly copyQuestions = output<void>();

  editQuestion(index: number, event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    this.questionsChange.emit(
      this.questions().map((question, currentIndex) =>
        currentIndex === index ? { ...question, text: target.value } : question,
      ),
    );
  }
}
