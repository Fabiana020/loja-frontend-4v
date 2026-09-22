import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProdutoService } from '../services/produto-service';
import { CarrinhoService, Produto } from '../carrinho-service';
import { CarrinhoComponent } from '../carrinho/carrinho';

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule, CarrinhoComponent],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css'
})
export class ProdutosComponent implements OnInit {

  produtos = signal<Produto[]>([]);

  carrinhoService = inject(CarrinhoService);

  constructor(private produtoService: ProdutoService) {}

  ngOnInit(): void {
    this.produtoService.obterProdutos().subscribe({
      next: (dados: Produto[]) => {
        this.produtos.set(dados);
      },
      error: (erro: any) => {
        console.error('Erro ao buscar produtos:', erro);
      }
    });
  }

  adicionarAoCarrinho(produto: Produto) {
    this.carrinhoService.adicionar({
      id: produto.id,
      produto: produto,
      quantidade: 1
    });
  }

}