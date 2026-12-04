const temperaturas = [24, 31, 28, 35]; // Dados iniciais
const campo = document.getElementById("valor"); // Entrada
const lista = document.getElementById("lista"); // Lista
const resumo = document.getElementById("resultado"); // Saída
function classificar(valor) { // Recebe uma temperatura
 if (valor >= 30) { // Verifica o limite
 return "Alerta"; // Devolve a classificação
 } // Encerra a condição
 return "Normal"; // Devolve o outro resultado
} // Encerra a função
function atualizar() { // Reconstrói o painel
 lista.textContent = ""; // Limpa a lista anterior
 let soma = 0; // Inicia a soma
 let alertas = 0; // Inicia o contador
 for (const valor of temperaturas) { // Percorre os dados
 soma += valor; // Soma a temperatura
 const status = classificar(valor); // Classifica
 if (status === "Alerta") { // Verifica o status
 alertas++; // Conta o alerta
 } // Encerra a condição
 const item = document.createElement("li"); // Cria item
 item.textContent = valor + " °C - " + status; // Texto
 lista.appendChild(item); // Insere item na página
 } // Encerra o laço
 const media = soma / temperaturas.length; // Média
 resumo.textContent = "Média: " + media.toFixed(1) +
 " | Alertas: " + alertas; // Exibe o resumo
} // Encerra a função
const botao = document.getElementById("adicionar"); // Botão
botao.addEventListener("click", function () { // Aguarda clique
 const valor = campo.valueAsNumber; // Lê o número
 if (!Number.isFinite(valor)) { // Valida a entrada
 alert("Digite uma temperatura válida."); // Avisa
 return; // Interrompe a inclusão
 } // Encerra a condição
 temperaturas.push(valor); // Adiciona ao array
 campo.value = ""; // Limpa o campo
 atualizar(); // Atualiza a página
 console.log("Medição adicionada:", valor); // Diagnóstico
}); // Encerra o evento
atualizar(); // Exibe os dados iniciais