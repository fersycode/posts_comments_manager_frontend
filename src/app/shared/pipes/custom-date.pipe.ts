import { Pipe, PipeTransform } from '@angular/core';
import { DateHelpers } from '../../core/utils/date-helpers';

@Pipe({
  name: 'customDate',
  standalone: true,
})
export class CustomDatePipe implements PipeTransform {
  transform(
    value: Date | string | null | undefined,
    format: 'short' | 'medium' | 'long' = 'medium',
  ): string {
    if (!value || value == undefined) return '';
    return DateHelpers.formatDate(value, format);
  }
}
