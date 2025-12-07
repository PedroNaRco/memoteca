import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ServicePensamento } from '../service-pensamento';
import { Pensamento } from '../pensamento';

@Component({
  selector: 'app-editar-pensamento',
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './editar-pensamento.html',
  styleUrl: './editar-pensamento.css',
})
export class EditarPensamento implements OnInit {

  formulario!: FormGroup;

  constructor(
    private service: ServicePensamento,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')

    this.formulario = this.formBuilder.group({
      id: [id],
      conteudo: ['', [Validators.required, Validators.pattern(/(.|\s)*\S(.|\s)*/)]],
      autoria: ['', [Validators.required, Validators.minLength(5)]],
      modelo: ['modelo1']
    })

    this.service.buscarPorId(parseInt(id!)).subscribe((pensamento) => {
      this.formulario.patchValue(pensamento)
    })
  }

  editarPensamento() {
    if (this.formulario.valid) {
      this.service.editarPensamento(this.formulario.value).subscribe(() => {
        this.router.navigate(['/listarPensamentos'])
      })
    }
  }

  cancelarPensamento() {
    this.router.navigate(['/listarPensamentos'])
  }

  habilitarBotao(): string {
    if (this.formulario.valid) {
      return 'botao'
    } else {
      return 'botao__desabilitado'
    }
  }
}
