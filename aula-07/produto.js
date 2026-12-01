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