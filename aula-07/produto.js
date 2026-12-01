class Produto {
  #nome;
  #preco;
  #estoque;

  constructor(nome, preco, estoque) {
    this.#nome = nome;
    this.#preco = preco;
    this.#estoque = estoque;
  }

  getNome() { return this.#nome; }
  getPreco() { return this.#preco; }
  getEstoque() { return this.#estoque; }
  setEstoque(qtd) { this.#estoque = qtd; }

  exibirInfo() {
    return `${this.#nome} | Preço: R$ ${this.#preco}` +
      ` | Estoque: ${this.#estoque}`;
  }
}
const produtos = [
  new Eletronico('Notebook', 3500, 5, 24),
  new Eletronico('Monitor', 1200, 8, 12),
  new Acessorio('Mouse', 120, 20, 'Periférico'),
  new Acessorio('Teclado', 250, 10, 'Periférico')
];

produtos.forEach(p => console.log(p.exibirInfo()));

const busca = produtos.find(p => p.getNome() === 'Nonitor');
console.log(busca.exibirInfo());

busca.setEstoque(15);
console.log('Estoque atualizado', busca.getEstoque());