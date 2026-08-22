import { Component, input, output, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-file-upload',
  imports: [DecimalPipe],
  templateUrl: './file-upload.html',
  styleUrl: './file-upload.css',
})
export class FileUploadComponent {
  label = input<string>('Upload Image or Document');
  accept = input<string>('image/*');
  maxSizeMb = input<number>(5);
  disabled = input<boolean>(false);

  selectedFile = signal<File | null>(null);
  isDragging = signal<boolean>(false);
  fileSelected = output<File>();

  onDragOver(event: DragEvent) {
    event.preventDefault();
    if (!this.disabled()) {
      this.isDragging.set(true);
    }
  }

  onDragLeave() {
    this.isDragging.set(false);
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging.set(false);
    if (this.disabled()) return;

    if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
      this.handleFile(event.dataTransfer.files[0]);
    }
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.handleFile(input.files[0]);
    }
  }

  private handleFile(file: File) {
    this.selectedFile.set(file);
    this.fileSelected.emit(file);
  }

  removeFile() {
    this.selectedFile.set(null);
  }
}
