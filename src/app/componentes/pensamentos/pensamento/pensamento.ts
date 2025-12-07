import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Pensamento as PensamentoInterface } from '../pensamento';


@Component({
  selector: 'app-pensamento',
  imports: [RouterModule, CommonModule],
  templateUrl: './pensamento.html',
  styleUrl: './pensamento.css',
})

export class Pensamento {
  @Input() pensamento: PensamentoInterface = {
    id: 0,
    conteudo: 'Aprendendo angular',
    autoria: 'Pedro',
    modelo: 'modelo1'
  }

  larguraPensamento(): string {
    if (this.pensamento.conteudo.length >= 256) {
      return 'pensamento-g'
    } else {
      return 'pensamento-p'
    }
  }
}