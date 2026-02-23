import { Pipe, PipeTransform } from '@angular/core';

export type FormatType =
  'decimal' | 'currency' | 'percentage' | 'hexadecimal' |
  'ordinal' | 'compact' | 'binary' | 'signed' |
  'exponential' | 'bytes' | 'scientific';

@Pipe({
  name: 'numericFormat',
  standalone: true
})
export class NumericFormatPipe implements PipeTransform {
  transform(value: number | string | null | undefined, formatType: FormatType = 'decimal'): string | null {
    if (value == null || value === '') return null;

    // Ensure the incoming value is a valid number
    const num = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(num)) return typeof value === 'string' ? value : null;

    try {
      switch (formatType) {
        case 'decimal':
          return new Intl.NumberFormat('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 4
          }).format(num);
        case 'currency':
          return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);
        case 'percentage':
          // Standard percentages
          return new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(num) + '%';
        case 'hexadecimal':
          // Handle negatives correctly for hex display if needed, but absolute is safer for standard visual representation
          return '0x' + Math.floor(Math.abs(num)).toString(16).toUpperCase();
        case 'ordinal':
          return this.formatOrdinal(num);
        case 'compact':
          return new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short', maximumFractionDigits: 2 }).format(num);
        case 'binary':
          return '0b' + Math.floor(Math.abs(num)).toString(2);
        case 'signed':
          return num > 0 ? `+${num}` : num.toString();
        case 'exponential':
          return num.toExponential(3);
        case 'scientific': {
          if (num === 0) return '0 × 10^0';
          const exponent = Math.floor(Math.log10(Math.abs(num)));
          const mantissa = num / Math.pow(10, exponent);
          return `${mantissa.toFixed(2)} × 10^${exponent}`;
        }
        case 'bytes':
          return this.formatBytes(num);
        default:
          return num.toString();
      }
    } catch {
      return num.toString();
    }
  }

  // Formats numbers into ordinals (1st, 2nd, 3rd, 4th)
  private formatOrdinal(num: number): string {
    const wholeNum = Math.round(num);
    const j = wholeNum % 10;
    const k = wholeNum % 100;

    if (j === 1 && k !== 11) return wholeNum + "st";
    if (j === 2 && k !== 12) return wholeNum + "nd";
    if (j === 3 && k !== 13) return wholeNum + "rd";

    return wholeNum + "th";
  }

  private formatBytes(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
    const i = Math.floor(Math.log(Math.abs(bytes)) / Math.log(k));
    const sizeIndex = Math.max(0, Math.min(i, sizes.length - 1));
    return parseFloat((bytes / Math.pow(k, sizeIndex)).toFixed(2)) + ' ' + sizes[sizeIndex];
  }
}
