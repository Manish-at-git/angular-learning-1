import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-progress',
  imports: [],
  templateUrl: './progress.html',
  styleUrl: './progress.css',
})
export class ProgressComponent {
  value = input<number>(0); // 0 - 100
  label = input<string | null>(null);
  showValue = input<boolean>(true);
  variant = input<'primary' | 'success' | 'warning' | 'danger'>('primary');

  clampedValue = computed(() => {
    return Math.min(100, Math.max(0, this.value()));
  });
}

