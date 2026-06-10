import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth';
import { API_URL } from './api';

/**
 * Anexa o token JWT às requisições da BoletoApi e
 * desloga o usuário caso a API retorne 401 (token expirado/inválido).
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);

  let request = req;
  if (auth.token && req.url.startsWith(API_URL)) {
    request = req.clone({
      setHeaders: { Authorization: `Bearer ${auth.token}` },
    });
  }

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      const isLoginCall = req.url.includes('/Auth/login');
      if (error.status === 401 && !isLoginCall) {
        auth.logout();
      }
      return throwError(() => error);
    }),
  );
};
