import { Component, OnInit } from '@angular/core';
import { Pensamento } from '../pensamento';
import { ActivatedRoute } from '@angular/router';
import { ServicePensamento } from '../service-pensamento';
import { Router } from '@angular/router';


@Component({
  selector: 'app-excluir-pensamento',
  imports: [],
  templateUrl: './excluir-pensamento.html',
  styleUrl: './excluir-pensamento.css',
})
export class ExcluirPensamento implements OnInit {

  pensamento: Pensamento = {
    id: 0,
    conteudo: 'Aprendendo angular',
    autoria: 'Pedro',
    modelo: 'modelo1'
  }

  constructor(
    private service: ServicePensamento,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')
    this.service.buscarPorId(parseInt(id!)).subscribe((pensamento) => {
      this.pensamento = pensamento
    })
  }

  simExcluir() {
    if (this.pensamento.id) {
      this.service.excluirPensamento(this.pensamento.id!).subscribe(() => {
        this.router.navigate(['/listarPensamentos'])
      })
    }
  }
  naoExcluir() {
    this.router.navigate(['/listarPensamentos'])
  }
}
