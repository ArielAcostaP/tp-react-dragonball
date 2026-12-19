npm install
npm run dev

## Configuracion de EmailJS

El formulario de contacto usa EmailJS. Copia `.env.example` como `.env.local` y completa:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

La plantilla de EmailJS debe usar las variables `name`, `email` y `message`. Reinicia el servidor de desarrollo luego de cambiar `.env.local`. No pongas la private key en el frontend; la public key es la que se usa desde el navegador.
