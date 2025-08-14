function enviarLead(formData) {
  const nombre = formData.get("nombre");
  const situacion = formData.get("situacion");

  // Aquí conectar la lógica para enviar por correo o API
  console.log("Datos del lead:", Object.fromEntries(formData.entries()));

  alert(
    `¡Gracias ${nombre}! Hemos recibido tu solicitud como "${situacion}". Te llamaremos en unos minutos.`
  );
}

const formContratar = document.getElementById("contratar");

if (formContratar) {
  formContratar.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(formContratar);
    enviarLead(formData);
  });
}
