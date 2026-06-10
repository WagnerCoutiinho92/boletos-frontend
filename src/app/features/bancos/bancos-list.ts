import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Banco } from '../../core/models';
import { BancosService } from './bancos-service';

@Component({
  selector: 'app-bancos-list',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './bancos-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BancosList {
  private readonly bancosService = inject(BancosService);

  protected readonly bancos = signal<Banco[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);
  protected readonly filtro = signal('');

  protected readonly filtrados = computed(() => {
    const termo = this.filtro().trim().toLowerCase();
    if (!termo) {
      return this.bancos();
    }
    return this.bancos().filter(
      (b) => b.codigoDoBanco.toLowerCase().includes(termo) || b.nomeDoBanco.toLowerCase().includes(termo),
    );
  });

  constructor() {
    this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.bancosService.list().subscribe({
      next: (bancos) => {
        this.bancos.set(bancos);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Não foi possível carregar os bancos.');
        this.loading.set(false);
      },
    });
  }

  protected onFiltro(event: Event): void {
    this.filtro.set((event.target as HTMLInputElement).value);
  }
}
