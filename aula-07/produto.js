class Produto {
  #nome;
  #preco;
  #estoque;

  constructor(nome, preco, estoque) {
    this.#nome = nome;
    this.#preco = preco;
    this.#estoque = estoque;
  }

  getNome() {
    return this.#nome;
  }

  getEstoque() {
    return this.#estoque;
  }

  setEstoque(novoEstoque) {
    this.#estoque = novoEstoque;
  }

  exibirInfo() {
    return `${this.#nome} | Preço: R$ ${this.#preco} | Estoque: ${this.#estoque}`;
  }
}

class Eletronico extends Produto {
  #garantiaMeses;

  constructor(nome, preco, estoque, garantiaMeses) {
    super(nome, preco, estoque);
    this.#garantiaMeses = garantiaMeses;
  }

  exibirInfo() {
    return `${super.exibirInfo()} | Garantia: ${this.#garantiaMeses} meses`;
  }
}

class Acessorio extends Produto {
  #categoria;

  constructor(nome, preco, estoque, categoria) {
    super(nome, preco, estoque);
    this.#categoria = categoria;
  }

  exibirInfo() {
    return `${super.exibirInfo()} | Categoria: ${this.#categoria}`;
  }
}

const produtos = [
  new Eletronico('Notebook', 3500, 5, 24),
  new Eletronico('Monitor', 1200, 8, 12),
  new Acessorio('Mouse', 120, 20, 'Periférico'),
  new Acessorio('Teclado', 250, 10, 'Periférico')
];

produtos.forEach(p => console.log(p.exibirInfo()));

const busca = produtos.find(p => p.getNome() === 'Monitor');
console.log(busca.exibirInfo());

busca.setEstoque(15);
console.log('Estoque atualizado', busca.getEstoque());