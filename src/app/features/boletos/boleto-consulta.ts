import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { Boleto } from '../../core/models';
import { BoletosService } from './boletos-service';

@Component({
  selector: 'app-boleto-consulta',
  imports: [RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './boleto-consulta.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoletoConsulta {
  private readonly boletosService = inject(BoletosService);
  private readonly route = inject(ActivatedRoute);

  /** Id do boleto recém-criado (vindo do formulário via query param). */
  protected readonly criadoId = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('criado'))),
    { initialValue: null },
  );

  protected readonly boleto = signal<Boleto | null>(null);
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly idBusca = signal('');

  /** Boleto vencido = data de vencimento anterior a agora (a API calcula o valorComJuros). */
  protected readonly vencido = computed(() => {
    const atual = this.boleto();
    if (!atual) {
      return false;
    }
    return new Date(atual.dataDeVencimento).getTime() < Date.now();
  });

  protected onIdInput(event: Event): void {
    this.idBusca.set((event.target as HTMLInputElement).value);
  }

  protected buscar(): void {
    const id = Number(this.idBusca());
    if (!this.idBusca().trim() || Number.isNaN(id) || id <= 0) {
      this.error.set('Informe um Id numérico válido.');
      this.boleto.set(null);
      return;
    }

    this.loading.set(true);
    this.error.set(null);
    this.boleto.set(null);

    this.boletosService.getById(id).subscribe({
      next: (boleto) => {
        this.boleto.set(boleto);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.loading.set(false);
        this.error.set(
          err.status === 404
            ? `Nenhum boleto encontrado com o Id ${id}.`
            : 'Erro ao consultar a API. Tente novamente.',
        );
      },
    });
  }
}
