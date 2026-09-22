import { Injectable, signal } from '@angular/core';

export type Produto = {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  quantidade: number;
  foto: string;
}

export type Item = {
  id: number;
  produto: Produto;
  quantidade: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {

  itens = signal<Item[]>([]);

  adicionar(item: Item) {
    const existente = this.itens().find(
      i => i.produto.id === item.produto.id
  );

  if (existente) {
    this.aumentarQuantidade(existente.id);
  } else {
    this.itens.update(itens => [...itens, item]);
  }
}

  aumentarQuantidade(id: number) {
    this.itens.update(itens =>
      itens.map(item =>
        item.id === id
          ? { ...item, quantidade: item.quantidade + 1 }
          : item
      )
    );
  }

  diminuirQuantidade(id: number) {
    this.itens.update(itens =>
      itens.map(item =>
        item.id === id && item.quantidade > 1
          ? { ...item, quantidade: item.quantidade - 1 }
          : item
      )
    );
  }

  remover(id: number) {
    this.itens.update(itens =>
      itens.filter(item => item.id !== id)
    );
  }

  obterTotal() {
    return this.itens().reduce(
      (total, item) => total + (item.produto.preco * item.quantidade),
      0
    );
  }
}