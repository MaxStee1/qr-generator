# Generador QR

Generador web de códigos QR para enlaces HTTP y HTTPS. Permite introducir una URL, normalizarla automáticamente y descargar el resultado como una imagen PNG.

![Estado](https://img.shields.io/badge/estado-activo-success)
![Tecnologías](https://img.shields.io/badge/Tecnolog%C3%ADas-HTML%20%7C%20CSS%20%7C%20JavaScript-informational)
[![Licencia: MIT](https://img.shields.io/badge/Licencia-MIT-2ea44f)](./LICENSE)
[![Demo en GitHub Pages](https://img.shields.io/badge/Demo-GitHub%20Pages-1f6feb?logo=githubpages)](https://maxstee1.github.io/qr-generator/)

> 🚀 **Demo en vivo:** <https://maxstee1.github.io/qr-generator/>

![Vista previa del Generador QR](assets/preview.png)

## Vista general

**Generador QR** es una aplicación web ligera basada en HTML, CSS y JavaScript. No requiere compilación ni un servidor backend: genera el código directamente en el navegador y ofrece una interfaz adaptable para escritorio y dispositivos móviles.

### Características

- Generación de códigos QR desde enlaces.
- Adición automática de `https://` cuando el usuario omite el protocolo.
- Validación de URLs con soporte exclusivo para `http` y `https`.
- Descarga del código generado en formato PNG.
- Interfaz responsive y accesible.
- Funcionamiento completamente local en el navegador.
- Iconos preparados para navegadores y dispositivos móviles.

## Tecnologías

- **HTML5** para la estructura semántica.
- **CSS3** para el diseño, la adaptación a móviles (responsive) y las animaciones.
- **JavaScript** para la validación y la generación del código.
- **[QRious](https://github.com/neocotic/qrious)** para renderizar los códigos QR en un elemento canvas.

La biblioteca QRious se carga desde jsDelivr mediante CDN.

## Requisitos

- Navegador moderno actualizado.
- Conexión a Internet para cargar QRious desde el CDN.
- Opcionalmente, Visual Studio Code con Live Server.

## Instalación

### Opción 1: Abrir directamente

1. Descarga o clona el repositorio:

```bash
git clone https://github.com/MaxStee1/qr-generator.git
```

2. Abre la carpeta del proyecto.
3. Ejecuta `index.html` con tu navegador.

> La apertura directa suele funcionar, ya que QRious se carga desde el CDN y el QR se dibuja en un canvas. Si el navegador bloquea la carga o la descarga desde `file://`, usa el servidor local de la opción 2.

### Opción 2: Servidor local

Desde Visual Studio Code:

1. Instala la extensión **Live Server**.
2. Abre la carpeta del proyecto.
3. Haz clic derecho sobre `index.html`.
4. Selecciona **Open with Live Server**.

También puedes iniciar un servidor mediante Python:

```bash
python -m http.server 5500
```

En Windows, si `python` no está disponible, prueba con:

```bash
py -m http.server 5500
```

Después, visita `http://localhost:5500`.

## Uso

1. Introduce una dirección en el campo **Enlace**.
2. Puedes escribir `ejemplo.com` o `https://ejemplo.com`.
3. Haz clic en **Generar QR**.
4. Selecciona **Descargar PNG** para guardar el código.
5. Usa **Limpiar** para restablecer el formulario.

Ejemplos válidos:

```text
https://github.com
http://ejemplo.com
ejemplo.com
```

## Arquitectura del proyecto

```text
qr-generator/
├── .gitignore
├── assets/
│   ├── preview.png
│   └── icons/
│       ├── apple-touch-icon.png
│       ├── favicon-32x32.png
│       ├── favicon.ico
│       └── favicon.svg
├── app.js
├── index.html
├── LICENSE
├── README.md
└── styles.css
```

## Archivos principales

- `index.html`: estructura de la interfaz y carga de recursos.
- `styles.css`: estilos visuales, diseño responsive y animaciones.
- `app.js`: normalización de URLs, validación, generación y descarga.
- `assets/icons/`: favicon e iconos para dispositivos móviles.
- `assets/preview.png`: captura de pantalla que se muestra en este README.
- `LICENSE`: licencia de uso del proyecto (MIT).

## Personalización

Puedes modificar los ajustes visuales o de generación QR desde los archivos existentes:

- Cambiar la resolución: modifica `size: 280` en `app.js`.
- Cambiar el nivel de corrección: modifica `level: "H"`.
- Cambiar el color del código: modifica `foreground: "#132028"`.
- Cambiar el fondo: modifica `background: "#ffffff"`.
- Cambiar el nombre descargado: modifica `mi-qr.png` en `app.js`.
- Ajustar colores y estilos: modifica las variables CSS en `styles.css`.

## Seguridad y privacidad

- La aplicación no almacena los enlaces ingresados.
- El proceso de generación se realiza en el navegador.
- Se solicita una conexión a Internet para descargar el archivo QRious desde el CDN.
- No se debe utilizar para crear códigos destinados a contenido o destinos desconocidos sin verificar la URL.

## Contribuciones

Las contribuciones son bienvenidas:

1. Crea un fork del repositorio.
2. Crea una rama descriptiva.
3. Realiza y prueba tus cambios.
4. Abre un Pull Request con una explicación clara.

## Licencia

Este proyecto se distribuye bajo la [Licencia MIT](./LICENSE). Consulta el archivo [LICENSE](./LICENSE) para más información.

## Autor

Desarrollado por **MaxStee1**.

- Repositorio: [MaxStee1/qr-generator](https://github.com/MaxStee1/qr-generator)
