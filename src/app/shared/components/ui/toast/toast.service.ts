import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  title: string;
  message?: string;
  type: ToastType;
  duration?: number;
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  toasts = signal<Toast[]>([]);

  show(options: { title: string; message?: string; type?: ToastType; duration?: number }) {
    const id = Math.random().toString(36).substring(2, 9);
    const toast: Toast = {
      id,
      title: options.title,
      message: options.message,
      type: options.type || 'info',
      duration: options.duration ?? 4000,
    };

    this.toasts.update((items) => [...items, toast]);

    if (toast.duration && toast.duration > 0) {
      setTimeout(() => {
        this.dismiss(id);
      }, toast.duration);
    }
  }

  success(title: string, message?: string) {
    this.show({ title, message, type: 'success' });
  }

  error(title: string, message?: string) {
    this.show({ title, message, type: 'error' });
  }

  info(title: string, message?: string) {
    this.show({ title, message, type: 'info' });
  }

  warning(title: string, message?: string) {
    this.show({ title, message, type: 'warning' });
  }

  dismiss(id: string) {
    this.toasts.update((items) => items.filter((t) => t.id !== id));
  }
}

