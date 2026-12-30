const form = document.getElementById("qrForm");
const input = document.getElementById("urlInput");
const errorText = document.getElementById("errorText");
const qrCanvas = document.getElementById("qrCanvas");
const placeholderText = document.getElementById("placeholderText");
const downloadBtn = document.getElementById("downloadBtn");
const clearBtn = document.getElementById("clearBtn");

let qr;

// QRious 4.x no lanza error cuando el texto no cabe en el QR: lo recorta en
// silencio (su generador incluye un "FIXME: Ensure that it fits instead of
// being truncated"). Con el nivel de corrección "H" y la versión 40, la
// capacidad máxima en modo byte es de 1273 caracteres (bytes en URLs ASCII).
const QR_MAX_LENGTH = 1273;

function normalizeUrl(rawValue) {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return "";
  }

  // Permite escribir dominios sin protocolo y asume https.
  const hasProtocol = /^https?:\/\//i.test(trimmed);
  return hasProtocol ? trimmed : `https://${trimmed}`;
}

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function showError(message) {
  errorText.textContent = message;
}

function clearError() {
  errorText.textContent = "";
}

function ensureQR() {
  if (!qr) {
    qr = new QRious({
      element: qrCanvas,
      value: "",
      size: 280,
      level: "H",
      foreground: "#132028",
      background: "#ffffff"
    });
  }
}

function resetResultView() {
  placeholderText.style.display = "block";
  qrCanvas.style.display = "none";
  downloadBtn.disabled = true;
}

function generateQr(link) {
  ensureQR();
  qr.set({ value: link });
  qrCanvas.style.display = "block";
  placeholderText.style.display = "none";
  downloadBtn.disabled = false;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearError();

  const normalized = normalizeUrl(input.value);

  if (!normalized) {
    showError("Pega un enlace para generar tu QR.");
    return;
  }

  if (!isValidHttpUrl(normalized)) {
    showError("El enlace no es válido. Usa una URL de tipo http o https.");
    return;
  }

  // QRious recorta el contenido que supera esta capacidad; se avisa antes para
  // no descargar un QR con una URL incompleta.
  if (normalized.length > QR_MAX_LENGTH) {
    showError(
      "El enlace es demasiado largo para generar un código QR completo. Acórtalo e inténtalo de nuevo."
    );
    return;
  }

  try {
    generateQr(normalized);
  } catch {
    // Red de seguridad ante fallos inesperados de la librería o del canvas.
    // Se descarta la instancia para reintentar después desde un estado limpio.
    qr = null;
    resetResultView();

    if (typeof QRious === "undefined") {
      showError(
        "No se pudo cargar la librería del código QR. Comprueba tu conexión a Internet y recarga la página."
      );
    } else {
      showError(
        "No se pudo generar el código QR. Inténtalo de nuevo con otro enlace."
      );
    }
  }
});

downloadBtn.addEventListener("click", () => {
  if (downloadBtn.disabled) {
    return;
  }

  const anchor = document.createElement("a");
  anchor.download = "mi-qr.png";
  anchor.href = qrCanvas.toDataURL("image/png");
  anchor.click();
});

clearBtn.addEventListener("click", () => {
  input.value = "";
  clearError();
  resetResultView();
});
