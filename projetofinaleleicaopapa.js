const prompt = require('prompt-sync')();

// Vetor para armazenar os cardeais
const cardeais = [];
const TOTAL_ELEITORES = 5;

// Função para cadastrar 5 cardeais
function cadastrarCardeais() {
  console.log("--- Cadastro de Cardeais ---");
  for (let i = 0; i < TOTAL_ELEITORES; i++) {
    const nome = prompt(`Digite o nome do Cardeal ${i + 1}: `);
    cardeais.push({
      id: i + 1,
      nome: nome,
      votos: 0,
    });
  }
  console.log("Cardeais cadastrados com sucesso!");
  console.log(cardeais);
}

// Função para exibir o menu de votação
function exibirMenuVotacao() {
  console.log("--- Votação para Papa ---");
  console.log("Escolha um cardeal para votar:");
  cardeais.forEach(cardeal => {
    console.log(`${cardeal.id} - ${cardeal.nome}`);
  });
}

// Função para processar a votação
function votar() {
  const voto = parseInt(prompt("Digite o número do cardeal que deseja votar: "));
  const cardealVotado = cardeais.find(cardeal => cardeal.id === voto);
  
  if (cardealVotado) {
    cardealVotado.votos++;
    console.log(`Voto registrado para ${cardealVotado.nome}.`);
  } else {
    console.log("Opção inválida. Por favor, digite um número de 1 a 5.");
  }
}

// Função para verificar se há um vencedor
function verificarVencedor() {
  const votosNecessarios = Math.ceil(TOTAL_ELEITORES * (2 / 3));

  console.log(`\nTotal de eleitores: ${TOTAL_ELEITORES}`);
  console.log(`Votos necessários para ser eleito: ${votosNecessarios}`);

  // Encontrar o cardeal com mais votos
  let cardealVencedor = null;
  let maxVotos = -1;

  for (const cardeal of cardeais) {
    if (cardeal.votos > maxVotos) {
      maxVotos = cardeal.votos;
      cardealVencedor = cardeal;
    }
  }

  // Verificar se o cardeal com mais votos atingiu 2/3
  if (cardealVencedor && cardealVencedor.votos >= votosNecessarios) {
    console.log("\n--- Resultado Final ---");
    console.log(`O novo Papa eleito é: ${cardealVencedor.nome} com ${cardealVencedor.votos} votos!`);
    return true; // Há um vencedor
  } else {
    console.log("\nNão há um vencedor com 2/3 dos votos nesta rodada. Uma nova rodada será iniciada.");
    return false; // Não há vencedor
  }
}

// Função principal que executa a eleição
function iniciarEleicao() {
  let eleito = false;
  let rodada = 1;

  // Cadastro dos cardeais (ocorre apenas uma vez)
  cadastrarCardeais();

  // Loop principal da eleição
  while (!eleito) {
    console.log(`\n--- Rodada de Votação ${rodada} ---`);
    let continuarVotacao = true;
    while (continuarVotacao) {
      exibirMenuVotacao();
      votar();
      
      const opcao = prompt("Deseja encerrar a votação desta rodada e ver o resultado? (S/N) ").toUpperCase();
      if (opcao === 'S') {
        continuarVotacao = false;
      }
    }

    // Após encerrar a votação, verificar o resultado
    eleito = verificarVencedor();
    rodada++;
  }
}

// Iniciar o programa
iniciarEleicao();