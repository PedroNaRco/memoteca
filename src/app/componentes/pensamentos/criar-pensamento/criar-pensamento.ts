import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { Pensamento } from '../pensamento';
import { ServicePensamento } from '../service-pensamento';


@Component({
  selector: 'app-criar-pensamento',
  imports: [FormsModule, RouterModule],
  templateUrl: './criar-pensamento.html',
  styleUrl: './criar-pensamento.css',
})
export class CriarPensamento {

  pensamento: Pensamento = {
    conteudo: 'Aprendendo angular',
    autoria: 'Pedro',
    modelo: 'modelo1'
  }

  constructor(private servicePensamento: ServicePensamento,
    private router: Router
  ) { }

  salvarPensamento() {
    this.servicePensamento.criarPensamento(this.pensamento).subscribe(() => {
      this.router.navigate(['/listarPensamentos'])
    })
  }
  cancelarPensamento() {
    this.router.navigate(['/listarPensamentos'])
  }
}
