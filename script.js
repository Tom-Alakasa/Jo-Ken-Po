const opcoes = ["Pedra", "Papel", "Tesoura"];

const res = document.getElementById("r");

function calc(op) {
  let opUser = op;
  let opPC = opcoes[Math.floor(Math.random() * 3)];

  let resultado = "";

  if (opUser === opPC) {
    resultado = "Empate!";
  } else if (
    (opUser === "Pedra" && opPC === "Tesoura") ||
    (opUser === "Papel" && opPC === "Pedra") ||
    (opUser === "Tesoura" && opPC === "Papel")
  ) {
    resultado = "Ganhou!";
  } else {
    resultado = "Perdeu, Tente novamente!";
  }

  res.innerHTML = `
    Você escolheu: ${opUser}<br>
    O Computador escolheu: ${opPC}<br>
    Então... Você: ${resultado}`;
}
