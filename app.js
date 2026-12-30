const form = document.getElementById("qrForm");
const input = document.getElementById("urlInput");
const errorText = document.getElementById("errorText");
const qrCanvas = document.getElementById("qrCanvas");
const placeholderText = document.getElementById("placeholderText");
const downloadBtn = document.getElementById("downloadBtn");
const clearBtn = document.getElementById("clearBtn");

let qr;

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

  generateQr(normalized);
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
  placeholderText.style.display = "block";
  qrCanvas.style.display = "none";
  downloadBtn.disabled = true;
});
