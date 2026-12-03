// Importa o leitor de perguntas do Node.js (não exige instalação).
const readline = require('node:readline/promises'); // Permite perguntar no terminal.
const { stdin, stdout } = require('node:process'); // Define entrada e saída.
async function main() { // Organiza a execução e permite usar await.
 const rl = readline.createInterface({ input: stdin, output: stdout }); // Abre a leitura.
 try { // Garante o fechamento da leitura ao terminar.
 console.log('1 - Manhã (R$ 20,00)'); // Exibe a primeira sessão.
 console.log('2 - Tarde (R$ 28,00)'); // Exibe a segunda sessão.
 console.log('3 - Noite (R$ 35,00)'); // Exibe a terceira sessão.
 const opcaoTexto = await rl.question('Sessão (1 a 3): '); // Lê a sessão.
 const idadeTexto = await rl.question('Idade: '); // Lê a idade.
 const quantidadeTexto = await rl.question('Quantidade (1 a 5): '); // Lê a quantidade.
 const associado = (await rl.question('Associado (sim/não): ')).trim().toLowerCase(); // Normaliza a 
resposta.
 const cupom = (await rl.question('Cupom (sim/não): ')).trim().toLowerCase(); // Normaliza a resposta.
 const opcao = Number(opcaoTexto); // Converte a sessão para número.
 const idade = Number(idadeTexto); // Converte a idade para número.
 const quantidade = Number(quantidadeTexto); // Converte a quantidade para número.
   if (!Number.isInteger(opcao) || opcao < 1 || opcao > 3) { // Valida a sessão.
 console.log('Erro: sessão inválida. Escolha 1, 2 ou 3.'); // Explica o erro.
 return; // Impede que o programa calcule.
 } else if (idadeTexto.trim() === '' || !Number.isInteger(idade) || idade < 0 || idade > 120) { // Valida 
idade.
 console.log('Erro: idade deve ser um inteiro entre 0 e 120.'); // Explica o erro.
 return; // Interrompe a execução.
 } else if (quantidadeTexto.trim() === '' || !Number.isInteger(quantidade) || quantidade < 1 || quantidade > 
5) { // Valida quantidade.
 console.log('Erro: quantidade deve ser um inteiro entre 1 e 5.'); // Explica o erro.
 return; // Interrompe a execução.
 } else if (associado !== 'sim' && associado !== 'não' && associado !== 'nao') { // Valida associado.
 console.log('Erro: responda sim ou não para associado.'); // Explica o erro.
 return; // Interrompe a execução.
 } else if (cupom !== 'sim' && cupom !== 'não' && cupom !== 'nao') { // Valida cupom.
 console.log('Erro: responda sim ou não para cupom.'); // Explica o erro.
 return; // Interrompe a execução.
 } // Termina a validação.
 let sessao = ''; // Guarda o nome da sessão.
 let preco = 0; // Guarda o preço de um ingresso.
 switch (opcao) { // Escolhe o preço pela opção informada.
 case 1: sessao = 'Manhã'; preco = 20; break; // Sessão da manhã.
 case 2: sessao = 'Tarde'; preco = 28; break; // Sessão da tarde.
 case 3: sessao = 'Noite'; preco = 35; break; // Sessão da noite.
 } // Finaliza a seleção.
 let desconto = 0; // Começa sem desconto.
 if (idade <= 12) { // Crianças até 12 anos.
 desconto = 50; // Desconto etário de 50%.
 } else if (idade >= 60) { // Pessoas a partir de 60 anos.
 desconto = 30; // Desconto etário de 30%.
 } else { // Pessoas entre 13 e 59 anos.
 desconto = 0; // Sem desconto por idade.
 } // Finaliza a regra de idade.
 if (associado === 'sim' && quantidade >= 2) { // Exige as duas condições.
 desconto += 10; // Soma 10 pontos percentuais.
 } // Finaliza o benefício de associado.
 if (cupom === 'sim' && (opcao === 1 || opcao === 2)) { // Cupom só manhã ou tarde.
 desconto += 5; // Soma 5 pontos percentuais.
 } // Finaliza a regra do cupom.
 let limiteAplicado = false; // Indica se o teto foi necessário.
 if (desconto > 60) { // Desafio extra: teto de 60%.
 desconto = 60; // Limita o desconto.
 limiteAplicado = true; // Registra que houve limitação.
 } // Finaliza a proteção.
 const subtotal = preco * quantidade; // Calcula o valor antes do desconto.
 const valorDesconto = subtotal * desconto / 100; // Calcula o desconto sobre o subtotal.
 const total = subtotal - valorDesconto; // Calcula o total final.
 const mensagem = desconto > 0 ? 'Benefício aplicado' : 'Preço integral'; // Usa o ternário.
 console.log('\n--- RESUMO DA COMPRA ---'); // Inicia o resumo.
 console.log('Sessão:', sessao); // Exibe a sessão.
 console.log('Preço unitário: R$', preco.toFixed(2)); // Exibe o preço.
 console.log('Quantidade:', quantidade); // Exibe a quantidade.
 console.log('Subtotal: R$', subtotal.toFixed(2)); // Exibe o subtotal.
 console.log('Desconto total:', desconto + '%'); // Exibe a porcentagem.
 console.log('Total a pagar: R$', total.toFixed(2)); // Exibe o total.
 console.log(mensagem); // Exibe a mensagem escolhida.
 if (limiteAplicado) { // Verifica se o teto foi acionado.
 console.log('Desconto máximo aplicado'); // Informa a proteção.
 } // Finaliza a mensagem extra.
 } finally { // Executa mesmo se houver return.
 rl.close(); // Encerra a leitura do terminal.
 } // Finaliza o bloco de limpeza.
} // Finaliza a função principal.
main().catch(console.error); // Inicia o programa e mostra erros inesperados.k