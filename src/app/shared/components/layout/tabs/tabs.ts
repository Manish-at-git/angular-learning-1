import { Component, input, model } from '@angular/core';

export type TabsVariant = 'underline' | 'pills' | 'segmented';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  icon?: string;
}

@Component({
  selector: 'app-tabs',
  imports: [],
  templateUrl: './tabs.html',
  styleUrl: './tabs.css',
})
export class TabsComponent {
  tabs = input<TabItem[]>([]);
  variant = input<TabsVariant>('underline');
  fullWidth = input<boolean>(false);

  // Two-way Model Signal for active tab ID
  activeTab = model<string>('');

  selectTab(id: string) {
    this.activeTab.set(id);
  }
}
