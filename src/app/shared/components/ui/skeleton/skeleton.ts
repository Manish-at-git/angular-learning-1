import { Component, input } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  imports: [],
  templateUrl: './skeleton.html',
  styleUrl: './skeleton.css',
})
export class SkeletonComponent {
  width = input<string>('100%');
  height = input<string>('1rem');
  rounded = input<'sm' | 'md' | 'lg' | 'xl' | 'full'>('lg');
}

