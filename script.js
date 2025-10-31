document.getElementById("calcular").addEventListener("click", function() {
  const pesoInput = document.getElementById("peso");
  const alturaInput = document.getElementById("altura");
  const peso = parseFloat(pesoInput.value);
  const altura = parseFloat(alturaInput.value);
  const resultadoBox = document.getElementById("resultado-box");
  const resultado = document.getElementById("resultado");
  const classificacao = document.getElementById("classificacao");
  const barra = document.getElementById("barra");

  // Reset visual
  pesoInput.classList.remove("erro");
  alturaInput.classList.remove("erro");
  resultadoBox.classList.remove("visivel");
  resultadoBox.style.backgroundColor = "#fff";
  barra.style.width = "0%";

  // Validação
  if (isNaN(peso) || isNaN(altura) || altura <= 0) {
    if (isNaN(peso)) pesoInput.classList.add("erro");
    if (isNaN(altura)) alturaInput.classList.add("erro");

    resultado.textContent = "Por favor, preencha todos os campos corretamente!";
    classificacao.textContent = "";
    resultadoBox.classList.add("visivel");
    resultadoBox.style.backgroundColor = "#f8d7da";
    return;
  }

  // Cálculo do IMC
  const imc = peso / (altura * altura);
  let classificacaoTexto = "";
  let corFundo = "";
  let corBarra = "";

  if (imc < 18.5) {
    classificacaoTexto = "Abaixo do peso";
    corFundo = "#fff3cd";
    corBarra = "#f1c40f";
  } else if (imc < 24.9) {
    classificacaoTexto = "Peso normal";
    corFundo = "#d4edda";
    corBarra = "#27ae60";
  } else if (imc < 29.9) {
    classificacaoTexto = "Sobrepeso";
    corFundo = "#fff3cd";
    corBarra = "#f39c12";
  } else if (imc < 34.9) {
    classificacaoTexto = "Obesidade grau I";
    corFundo = "#f8d7da";
    corBarra = "#e67e22";
  } else if (imc < 39.9) {
    classificacaoTexto = "Obesidade grau II";
    corFundo = "#f5c6cb";
    corBarra = "#e74c3c";
  } else {
    classificacaoTexto = "Obesidade grau III (mórbida)";
    corFundo = "#f1b0b7";
    corBarra = "#c0392b";
  }

  // Exibe resultado
  resultado.textContent = `Seu IMC é ${imc.toFixed(2)}`;
  classificacao.textContent = classificacaoTexto;
  resultadoBox.style.backgroundColor = corFundo;

  // Barra de progresso (limite de 0 a 40+)
  let largura = Math.min((imc / 40) * 100, 100);
  barra.style.backgroundColor = corBarra;
  barra.style.width = largura + "%";

  // Mostra o resultado animado
  resultadoBox.classList.add("visivel");
});