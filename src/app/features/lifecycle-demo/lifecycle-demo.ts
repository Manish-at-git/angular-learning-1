import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChildTimerComponent, LogEntry } from './child-timer/child-timer';
import { ButtonComponent } from '../../shared/components/ui/button/button';
import { BadgeComponent } from '../../shared/components/ui/badge/badge';

@Component({
  selector: 'app-lifecycle-demo',
  imports: [RouterLink, ChildTimerComponent, ButtonComponent, BadgeComponent],
  templateUrl: './lifecycle-demo.html',
  styleUrl: './lifecycle-demo.css',
})
export class LifecycleDemoComponent {
  // Parent state
  isChildMounted = signal<boolean>(true);
  countProp = signal<number>(1);
  
  // Real-time Event Log stream
  lifecycleLogs = signal<LogEntry[]>([]);

  handleChildLog(entry: LogEntry) {
    this.lifecycleLogs.update((logs) => [entry, ...logs]);
  }

  toggleChildMount() {
    this.isChildMounted.update((val) => !val);
  }

  incrementProp() {
    this.countProp.update((val) => val + 1);
  }

  clearLogs() {
    this.lifecycleLogs.set([]);
  }
}

