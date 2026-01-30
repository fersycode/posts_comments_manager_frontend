import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  static noWhitespace(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }

      const isWhitespace = (control.value || '').trim().length === 0;
      return isWhitespace ? { whitespace: true } : null;
    };
  }

  static minWords(minWords: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }

      const wordCount = control.value.trim().split(/\s+/).length;
      return wordCount < minWords ? { minWords: { required: minWords, actual: wordCount } } : null;
    };
  }

  static maxWords(maxWords: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }

      const wordCount = control.value.trim().split(/\s+/).length;
      return wordCount > maxWords ? { maxWords: { required: maxWords, actual: wordCount } } : null;
    };
  }

  static alphanumeric(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }

      const regex = /^[a-zA-Z0-9\s]*$/;
      const valid = regex.test(control.value);
      return valid ? null : { alphanumeric: true };
    };
  }

  static noSpecialChars(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }

      const regex = /^[a-zA-Z0-9\s,.\-_@]*$/;
      const valid = regex.test(control.value);
      return valid ? null : { specialChars: true };
    };
  }
}
