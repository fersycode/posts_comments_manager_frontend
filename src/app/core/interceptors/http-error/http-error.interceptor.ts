import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ErrorService } from '../../services/error/error.service';
import { AuthService } from '../../../features/auth/services/auth.service';

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const errorService = inject(ErrorService);
  const authService = inject(AuthService);

  let authReq = req;

  const token = authService.getToken();

  if (token) {
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  return next(authReq).pipe(
    catchError((error) => {
      const errorMessage = errorService.mapErrorMessage(error);
      errorService.showError(errorMessage);

      console.error('HTTP Error:', error);

      return throwError(() => error);
    }),
  );
};
