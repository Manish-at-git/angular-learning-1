import {
  Component,
  Input,
  OnInit,
  OnChanges,
  AfterViewInit,
  OnDestroy,
  SimpleChanges,
  ElementRef,
  ViewChild,
  output,
  effect,
  DestroyRef,
  inject,
  afterNextRender,
} from '@angular/core';

export interface LogEntry {
  hook: string;
  reactEquivalent: string;
  detail: string;
  time: string;
  badgeColor: string;
}

@Component({
  selector: 'app-child-timer',
  imports: [],
  templateUrl: './child-timer.html',
  styleUrl: './child-timer.css',
})
export class ChildTimerComponent implements OnInit, OnChanges, AfterViewInit, OnDestroy {
  // Input prop passed from parent
  @Input() parentCount: number = 0;

  // ViewChild for accessing native DOM element after view init
  @ViewChild('timerDisplay') timerElementRef!: ElementRef<HTMLSpanElement>;

  // Event output to stream logs to parent dashboard
  logEvent = output<LogEntry>();

  // Internal state
  secondsElapsed: number = 0;
  private intervalId: any = null;
  private destroyRef = inject(DestroyRef);

  constructor() {
    this.addLog(
      'constructor()',
      'Initial function execution / Hook setup',
      'Class instantiated. Dependency Injection (DI) is available, but @Input values are NOT yet bound.',
      'bg-slate-700 text-slate-200'
    );

    // 1. Modern Signal / Reactivity Effect
    effect(() => {
      // Runs automatically in reactive context
      this.addLog(
        'effect()',
        'useEffect(() => { ... }, [dependencies])',
        'Signal reactivity listener active.',
        'bg-indigo-500/20 text-indigo-300'
      );
    });

    // 2. Modern Functional DestroyRef Cleanup (Alternative to ngOnDestroy)
    this.destroyRef.onDestroy(() => {
      this.addLog(
        'DestroyRef.onDestroy()',
        'useEffect cleanup: return () => { ... }',
        'Functional cleanup callback fired via DestroyRef.',
        'bg-rose-500/20 text-rose-300'
      );
    });

    // 3. Modern SSR-safe DOM access
    afterNextRender(() => {
      this.addLog(
        'afterNextRender()',
        'useLayoutEffect / requestAnimationFrame',
        'Guaranteed browser-only render phase complete. Safe for measuring layout or 3rd-party DOM canvas libraries.',
        'bg-cyan-500/20 text-cyan-300'
      );
    });
  }

  // 4. ngOnChanges: Called when @Input props change (BEFORE ngOnInit on first run)
  ngOnChanges(changes: SimpleChanges): void {
    const currentVal = changes['parentCount']?.currentValue;
    const prevVal = changes['parentCount']?.previousValue;
    const isFirstChange = changes['parentCount']?.isFirstChange();

    this.addLog(
      'ngOnChanges()',
      'useEffect(() => {}, [parentCount])',
      `Input changed: parentCount was ${prevVal ?? 'undefined'}, now ${currentVal} (First change: ${isFirstChange})`,
      'bg-amber-500/20 text-amber-300'
    );
  }

  // 5. ngOnInit: Component initialized and Inputs are ready
  ngOnInit(): void {
    this.addLog(
      'ngOnInit()',
      'useEffect(() => {}, []) on initial mount',
      'Component fully initialized. Best place to start HTTP data fetching or initialize timers.',
      'bg-emerald-500/20 text-emerald-300'
    );

    // Start a 1-second interval timer
    this.intervalId = setInterval(() => {
      this.secondsElapsed++;
    }, 1000);
  }

  // 6. ngAfterViewInit: DOM & ViewChildren are rendered
  ngAfterViewInit(): void {
    const el = this.timerElementRef?.nativeElement;
    this.addLog(
      'ngAfterViewInit()',
      'useLayoutEffect() / useRef attached',
      `Template DOM fully rendered and ViewChild accessible. Element tag: <${el?.tagName.toLowerCase()}>`,
      'bg-violet-500/20 text-violet-300'
    );
  }

  // 7. ngOnDestroy: Cleanup before component is removed from DOM
  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    this.addLog(
      'ngOnDestroy()',
      'useEffect cleanup: return () => { clearInterval(...) }',
      'Component unmounted from DOM. Cleared setInterval to prevent memory leaks!',
      'bg-red-500/20 text-red-300'
    );
  }

  private addLog(hook: string, reactEquivalent: string, detail: string, badgeColor: string) {
    const now = new Date();
    const time = `${now.toLocaleTimeString()}.${now.getMilliseconds().toString().padStart(3, '0')}`;
    this.logEvent.emit({ hook, reactEquivalent, detail, time, badgeColor });
  }
}

