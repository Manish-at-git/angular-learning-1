import { Component, input } from '@angular/core';

export interface TableColumn<T = any> {
  key: keyof T | string;
  header: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

@Component({
  selector: 'app-table',
  imports: [],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class TableComponent<T extends Record<string, any> = any> {
  columns = input<TableColumn<T>[]>([]);
  data = input<T[]>([]);
  emptyMessage = input<string>('No records available');
}

