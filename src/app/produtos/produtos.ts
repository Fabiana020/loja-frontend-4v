import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProdutoService } from '../services/produto-service';

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css'
})
export class ProdutosComponent implements OnInit {

  produtos = signal<any[]>([]);

  constructor(private produtoService: ProdutoService) {}

  ngOnInit(): void {
    this.produtoService.obterProdutos().subscribe({
      next: (dados: any) => {
        this.produtos.set(dados);
      },
      error: (erro: any) => {
        console.error('Erro ao buscar produtos:', erro);
      }
    });
  }
}