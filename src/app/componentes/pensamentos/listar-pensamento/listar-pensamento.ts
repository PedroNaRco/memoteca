import { BotaoCarregarMais } from './botao-carregar-mais/botao-carregar-mais';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Pensamento as PensamentoComponent } from '../pensamento/pensamento';
import { Pensamento } from '../pensamento';
import { CommonModule } from '@angular/common';
import { ServicePensamento } from '../service-pensamento';



@Component({
  selector: 'app-listar-pensamento',
  imports: [RouterModule, PensamentoComponent, CommonModule, BotaoCarregarMais],
  templateUrl: './listar-pensamento.html',
  styleUrl: './listar-pensamento.css',
})
export class ListarPensamento {
  listaPensamentos: Pensamento[] = [];
  paginaAtual: number = 1;
  haMaisPensamentos: boolean = true;

  constructor(private servicePensamento: ServicePensamento) { }

  ngOnInit(): void {
    this.servicePensamento.listar(this.paginaAtual).subscribe((listaPensamentos) => this.listaPensamentos = listaPensamentos)
  }

  carregarMaisPensamentos() {
    this.servicePensamento.listar(++this.paginaAtual).subscribe((listaPensamentos) => this.listaPensamentos.push(...listaPensamentos))
    if (!this.listaPensamentos.length) {
      this.haMaisPensamentos = false;
    }
  }
}
