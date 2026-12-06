document.querySelector("#contacto").innerHTML = `
<div class="text-center mb-4">
  <h2 class="display-5 text-y2k-gradient fw-bold">Contacto</h2>
</div>
<div class="row justify-content-center">
  <div class="col-lg-8">
    <div class="contact-card y2k-card p-4 rounded-4 shadow-lg">
      <h3 class=" fw-bold text-gradient text-center mb-4">Envíame un Mensaje</h3>
      <form id="mensajeContacto" novalidate>
  <div class="mb-3">
    <label for="nombre" class="form-label fw-bold small">Nombre</label>
    <input type="text" id="nombre" name="nombre" class="form-control rounded-pill px-3 py-2" placeholder="Tu nombre" required minlength="3" maxlength="60">
    <div class="invalid-feedback">Escribe tu nombre (mínimo 3 caracteres).</div>
  </div>

  <div class="row mb-3">
    <div class="col-md-6 mb-3 mb-md-0">
      <label for="email" class="form-label fw-bold small">Correo electrónico</label>
      <input type="email" id="email" name="email" class="form-control rounded-pill px-3 py-2" placeholder="nombre@ejemplo.com" required>
      <div class="invalid-feedback">Escribe un correo válido.</div>
    </div>
    <div class="col-md-6">
      <label for="telefono" class="form-label fw-bold small">Teléfono (opcional)</label>
      <input type="tel" id="telefono" name="telefono" class="form-control rounded-pill px-3 py-2" placeholder="5512345678" pattern="[0-9]{10}" maxlength="10" inputmode="numeric">
      <div class="invalid-feedback">Debe tener 10 dígitos, solo números.</div>
    </div>
  </div>

  <div class="mb-3">
    <label for="asunto" class="form-label fw-bold small">Asunto</label>
    <input type="text" id="asunto" name="asunto" class="form-control rounded-pill px-3 py-2" placeholder="¿En qué puedo ayudarte?" required minlength="3" maxlength="100">
    <div class="invalid-feedback">El mensaje debe tener al menos 10 caracteres.</div>
  </div>
  <div class="mb-4">
              <label class="form-label fw-bold small">Mensaje</label>
              <textarea id="mensaje" name="mensaje" class="form-control rounded-4 p-3" rows="4" placeholder="Escribe tu mensaje aquí..." required minlength="20" maxlength="200"></textarea>
              <div class="invalid-feedback">El mensaje debe tener al menos 20 caracteres.</div>
        </div>
  <input type="text" name="_gotcha" class="d-none" tabindex="-1" autocomplete="off">
  <div class="text-center">
    <button type="submit" id="btnEnvioContacto" class="btn btn-y2k px-5 py-2 w-100 rounded-pill">
      <i class="fa-solid fa-paper-plane me-2"></i> Enviar mensaje
    </button>
  </div>

  <div id="estadoEnvio" class="mt-3 text-center fw-bold small" role="status" aria-live="polite"></div>
</form>
    </div>
  </div>
  <!-- Ventana de datos de contacto -->
  <div class="col-lg-4">
    <div class="y2k-window">
      <div class="p-4">      
      <h3 class=" fw-bold text-gradient text-center mb-4">Encuentrame en:</h3>
        <div class="stack-box d-flex align-items-start gap-3">
          <div class="fs-2 text-danger">
            <i class="fa-solid fa-envelope"></i>
          </div>
          <div>
            <h6 class="fw-bold mb-1 text-break">Correo electrónico</h6>
            <p class="lead text-dark fs-6 text-break">marianaalarcon519@gmail.com</p>
          </div>
        </div>
        <div class="stack-box d-flex align-items-start gap-3">
          <div class="fs-2 text-danger">
            <i class="fa-brands fa-github"></i>
          </div>
          <div>
            <h6 class=" fw-bold mb-1 text-break">GitHub</h6>
            <p class="lead text-dark fs-6 text-break">@marianaaquinoalarcon</p>
          </div>
        </div>
        <div class="stack-box d-flex align-items-start gap-3">
          <div class="fs-2 text-danger">
            <i class="fa-brands fa-linkedin"></i>
          </div>
        <div>
          <h6 class="fw-bold mb-1 text-break">LinkedIn</h6>
          <p class="lead text-dark fs-6 text-break">linkedin.com/in/mariana-arleth-aquino-alarcon </p>      
        </div>
      </div>
    </div>
  </div>
</div>
`;

const form = document.getElementById('mensajeContacto');
const boton = document.getElementById('btnEnvioContacto');
const estado = document.getElementById('estadoEnvio');
const ENDPOINT = 'https://formspree.io/f/xeakqkav';

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    form.querySelector(':invalid')?.focus();
    return;
  }

  boton.disabled = true;
  estado.className = 'mt-3 text-center fw-bold small text-dark';
  estado.textContent = 'Enviando...';

  try {
    const respuesta = await fetch(ENDPOINT, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });

    if (respuesta.ok) {
      estado.className = 'mt-3 text-center fw-bold small text-success';
      estado.textContent = '¡Mensaje enviado! Te responderé tan pronto como sea posible.';
      form.reset();
      form.classList.remove('was-validated');
    } else {
      throw new Error('Error del servidor');
    }
  } catch (error) {
    estado.className = 'mt-3 text-center fw-bold small text-danger';
    estado.textContent = 'No se pudo enviar. Intenta de nuevo o escríbeme por correo.';
  } finally {
    boton.disabled = false;
  }
});

document.getElementById('telefono').addEventListener('input', (e) => {
  e.target.value = e.target.value.replace(/\D/g, '');
});