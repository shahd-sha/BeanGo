import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'tnd' })
export class TndPipe implements PipeTransform {
  transform(value: number | string | null | undefined): string {
    const amount = Number(value ?? 0);
    if (Number.isNaN(amount)) {
      return '0';
    }
    return Number.isInteger(amount) ? `${amount}` : amount.toFixed(2);
  }
}
