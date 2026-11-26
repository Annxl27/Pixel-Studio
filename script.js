// Mensaje de bienvenida en la consola
console.log("¡Bienvenido a Pixel Studio!");

// Año automático en el pie de página
const footer = document.querySelector("footer");

if (footer) {
  footer.innerHTML = `© ${new Date().getFullYear()} Pixel Studio. Todos los derechos reservados.`;
