import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Banco } from '../../core/models';
import { BancosService } from '../bancos/bancos-service';
import { BoletosService } from './boletos-service';

type CampoBoleto =
  | 'nomeDoPagador'
  | 'cpfCnpjDoPagador'
  | 'nomeDosBeneficiario'
  | 'cpfCnpjDoBeneficiario'
  | 'valor'
  | 'dataDeVencimento'
  | 'observacao'
  | 'bancoId';

@Component({
  selector: 'app-boleto-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './boleto-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoletoForm {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly boletosService = inject(BoletosService);
  private readonly bancosService = inject(BancosService);
  private readonly router = inject(Router);

  protected readonly bancos = signal<Banco[]>([]);
  protected readonly saving = signal(false);
  protected readonly serverError = signal<string | null>(null);

  protected readonly form = this.fb.group({
    nomeDoPagador: ['', [Validators.required, Validators.maxLength(150)]],
    cpfCnpjDoPagador: ['', [Validators.required, Validators.maxLength(18)]],
    nomeDosBeneficiario: ['', [Validators.required, Validators.maxLength(150)]],
    cpfCnpjDoBeneficiario: ['', [Validators.required, Validators.maxLength(18)]],
    valor: [null as number | null, [Validators.required, Validators.min(0.01)]],
    dataDeVencimento: ['', Validators.required],
    observacao: [''],
    bancoId: [null as number | null, Validators.required],
  });

  constructor() {
    this.bancosService.list().subscribe({
      next: (bancos) => this.bancos.set(bancos),
      error: () => this.serverError.set('Não foi possível carregar a lista de bancos.'),
    });
  }

  protected invalid(name: CampoBoleto): boolean {
    const control = this.form.controls[name];
    return control.invalid && control.touched;
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.serverError.set(null);

    const raw = this.form.getRawValue();
    this.boletosService
      .create({
        nomeDoPagador: raw.nomeDoPagador,
        cpfCnpjDoPagador: raw.cpfCnpjDoPagador,
        nomeDosBeneficiario: raw.nomeDosBeneficiario,
        cpfCnpjDoBeneficiario: raw.cpfCnpjDoBeneficiario,
        valor: raw.valor ?? 0,
        dataDeVencimento: raw.dataDeVencimento,
        observacao: raw.observacao || undefined,
        bancoId: raw.bancoId ?? 0,
      })
      .subscribe({
        next: (criado) => {
          this.router.navigate(['/boletos'], { queryParams: { criado: criado?.id ?? '' } });
        },
        error: (err: HttpErrorResponse) => {
          this.saving.set(false);
          this.serverError.set(
            err.status === 400
              ? 'Não foi possível salvar. Verifique os dados informados.'
              : 'Erro ao comunicar com a API. Tente novamente.',
          );
        },
      });
  }
}
