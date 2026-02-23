import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NumericFormatPipe, FormatType } from './numeric-format.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, NumericFormatPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  inputValue: number | null = 1048576; // Default to 1MB logic for nice bytes display out of the box
  selectedFormat: FormatType = 'decimal';

  formats: FormatType[] = [
    'decimal', 'currency', 'percentage', 'hexadecimal',
    'ordinal', 'compact', 'binary', 'signed',
    'exponential', 'bytes', 'scientific'
  ];

  selectFormat(format: FormatType) {
    this.selectedFormat = format;
  }
}
