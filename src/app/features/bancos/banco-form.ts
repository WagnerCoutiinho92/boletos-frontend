import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { BancosService } from './bancos-service';

@Component({
  selector: 'app-banco-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './banco-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BancoForm {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly bancosService = inject(BancosService);
  private readonly router = inject(Router);

  protected readonly saving = signal(false);
  protected readonly serverError = signal<string | null>(null);

  protected readonly form = this.fb.group({
    codigo: ['', [Validators.required, Validators.pattern(/^\d{3}$/)]],
    nome: ['', [Validators.required, Validators.maxLength(100)]],
    percentualJuros: [null as number | null, [Validators.required, Validators.min(0)]],
  });

  protected invalid(name: 'codigo' | 'nome' | 'percentualJuros'): boolean {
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
    this.bancosService
      .create({
        codigoDoBanco: raw.codigo,
        nomeDoBanco: raw.nome,
        percentualDeJuros: raw.percentualJuros ?? 0,
      })
      .subscribe({
        next: () => this.router.navigateByUrl('/bancos'),
        error: (err: HttpErrorResponse) => {
          this.saving.set(false);
          this.serverError.set(
            err.status === 400 || err.status === 409
              ? 'Não foi possível salvar. Verifique os dados (o código pode já estar cadastrado).'
              : 'Erro ao comunicar com a API. Tente novamente.',
          );
        },
      });
  }
}
