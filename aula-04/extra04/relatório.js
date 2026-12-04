const temperaturas = [24, 31, 28, 35]; // Dados iniciais
function classificar(valor) { // Recebe uma temperatura
 if (valor >= 30) { // Verifica o limite
 return "Alerta"; // Devolve a classificação
 } // Encerra a condição
 return "Normal"; // Devolve o outro resultado
} // Encerra a função
let soma = 0; // Inicia a soma
let alertas = 0; // Inicia o contador
for (const valor of temperaturas) { // Percorre o array
 soma += valor; // Acumula a temperatura
 const status = classificar(valor); // Classifica
 if (status === "Alerta") { // Confere o status
 alertas++; // Conta mais um alerta
 } // Encerra a condição
 console.log(valor + " °C - " + status); // Exibe
} // Encerra o laço
const media = soma / temperaturas.length; // Calcula média
console.log("Média:", media.toFixed(1)); // Mostra média
console.log("Alertas:", alertas); // Mostra quantidade