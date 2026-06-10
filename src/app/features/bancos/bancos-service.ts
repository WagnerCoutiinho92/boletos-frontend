import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../../core/api';
import { Banco } from '../../core/models';

@Injectable({ providedIn: 'root' })
export class BancosService {
  private readonly http = inject(HttpClient);

  list(): Observable<Banco[]> {
    return this.http.get<Banco[]>(`${API_URL}/Bancos`);
  }

  getByCodigo(codigo: string): Observable<Banco> {
    return this.http.get<Banco>(`${API_URL}/Bancos/${codigo}`);
  }

  create(banco: Banco): Observable<Banco> {
    return this.http.post<Banco>(`${API_URL}/Bancos`, banco);
  }
}
