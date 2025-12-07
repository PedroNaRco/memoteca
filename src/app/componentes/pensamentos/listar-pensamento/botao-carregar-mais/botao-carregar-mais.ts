import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-botao-carregar-mais',
  imports: [CommonModule],
  templateUrl: './botao-carregar-mais.html',
  styleUrl: './botao-carregar-mais.css',
})
export class BotaoCarregarMais {

  @Input() haMaisPensamentos: boolean = false;



  constructor() { }

}
