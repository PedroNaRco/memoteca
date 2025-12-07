import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { Pensamento } from '../pensamento';
import { ServicePensamento } from '../service-pensamento';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-criar-pensamento',
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './criar-pensamento.html',
  styleUrl: './criar-pensamento.css',
})
export class CriarPensamento implements OnInit {

  formulario!: FormGroup;

  constructor(
    private servicePensamento: ServicePensamento,
    private router: Router,
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    this.formulario = this.formBuilder.group({
      conteudo: ['', [Validators.compose([Validators.required, Validators.pattern(/^[a-zA-Z ]+$/)])]],
      autoria: ['', [Validators.compose([Validators.required, Validators.minLength(5)])]],
      modelo: ['modelo1']
    })
  }

  salvarPensamento() {
    console.log(this.formulario.get('autoria')?.errors)
    if (this.formulario.valid) {
      this.servicePensamento.criarPensamento(this.formulario.value).subscribe(() => {
        this.router.navigate(['/listarPensamentos'])
      })
    }

  }
  cancelarPensamento() {
    this.router.navigate(['/listarPensamentos'])
  }
  habilitarBotao():string {
    if (this.formulario.valid) {
      return 'botao'
    }else{
      return 'botao_desabilitado'
    }
  }
}
