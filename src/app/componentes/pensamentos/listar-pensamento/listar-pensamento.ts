import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Pensamento as PensamentoComponent } from '../pensamento/pensamento';
import { Pensamento } from '../pensamento';
import { CommonModule } from '@angular/common';
import { ServicePensamento } from '../service-pensamento';



@Component({
  selector: 'app-listar-pensamento',
  imports: [RouterModule, PensamentoComponent, CommonModule],
  templateUrl: './listar-pensamento.html',
  styleUrl: './listar-pensamento.css',
})
export class ListarPensamento {
  listaPensamentos: Pensamento[] = [];

  constructor(private servicePensamento: ServicePensamento) { }

  ngOnInit(): void {
    this.servicePensamento.listar().subscribe((listaPensamentos) => this.listaPensamentos = listaPensamentos)
  }
}
