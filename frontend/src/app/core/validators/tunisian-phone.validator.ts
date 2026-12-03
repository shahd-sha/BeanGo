import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/** Mobile tunisien : 8 chiffres commençant par 2, 4, 5 ou 9, préfixe +216 facultatif. */
export function tunisianPhoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').replace(/\s/g, '');
    if (!value) {
      return null;
    }
    return /^(?:\+216)?[2459]\d{7}$/.test(value) ? null : { tunisianPhone: true };
  };
}
