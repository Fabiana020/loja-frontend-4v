import { Component, computed, inject } from '@angular/core';
import { CarrinhoService } from '../carrinho-service';

@Component({
  selector: 'app-carrinho',
  standalone: true,
  imports: [],
  templateUrl: './carrinho.html',
  styleUrl: './carrinho.css'
})
export class CarrinhoComponent {

  carrinhoService = inject(CarrinhoService);

  quantidade = computed(() =>
    this.carrinhoService.itens().reduce(
      (total, item) => total + item.quantidade,
      0
    )
  );

}