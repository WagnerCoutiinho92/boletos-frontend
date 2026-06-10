import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../../core/api';
import { Boleto, NovoBoleto } from '../../core/models';

@Injectable({ providedIn: 'root' })
export class BoletosService {
  private readonly http = inject(HttpClient);

  getById(id: number): Observable<Boleto> {
    return this.http.get<Boleto>(`${API_URL}/Boletos/${id}`);
  }

  create(boleto: NovoBoleto): Observable<Boleto> {
    return this.http.post<Boleto>(`${API_URL}/Boletos`, boleto);
  }
}
