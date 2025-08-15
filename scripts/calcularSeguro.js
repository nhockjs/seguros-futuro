function calcularSeguro(salario, antiguedad) {
  const resultado = document.getElementById("calculadoraResultado");
  const salarioDesempleado = salario * 0.8;
  let valorSeguro;

  if (antiguedad < 12) {
    resultado.innerHTML = "Debes tener al menos 12 meses de antigüedad";
    return;
  }

  if (salario > 3000000) {
    resultado.innerHTML = "El salario debe ser menor $3.000.000 COP";
    return;
  }

  if (antiguedad > 25) {
    valorSeguro = salarioDesempleado * antiguedad * 0.00003;
  } else {
    valorSeguro = salarioDesempleado * antiguedad * 0.0002;
  }

  const formatCOP = (valor) =>
    valor.toLocaleString("es-CO", { style: "currency", currency: "COP" });

  if (resultado) {
    resultado.innerHTML = `
      <strong>Salario desempleado(80%):</strong> ${formatCOP(
        salarioDesempleado
      )}<br>
      <strong>Cuota de seguro:</strong> ${formatCOP(valorSeguro)}
    `;
  }
}

const formCalculadora = document.getElementById("calculadora");

if (formCalculadora) {
  formCalculadora.addEventListener("submit", (event) => {
    event.preventDefault();

    const salario = parseFloat(document.getElementById("salario").value);
    const antiguedad = parseInt(document.getElementById("antiguedad").value);

    calcularSeguro(salario, antiguedad);
  });
}
