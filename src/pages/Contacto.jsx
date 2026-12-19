import { useState } from 'react'
import emailjs from '@emailjs/browser'

function Contacto() {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [estado, setEstado] = useState('')

  async function enviar(evento) {
    evento.preventDefault()

    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } =
      import.meta.env

    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
      setEstado('config-error')
      return
    }

    setEstado('enviando')

    try {
      await emailjs.send(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        { name: nombre, email, message: mensaje },
        { publicKey: VITE_EMAILJS_PUBLIC_KEY },
      )
      setEstado('ok')
      setNombre('')
      setEmail('')
      setMensaje('')
    } catch (error) {
      console.error('Error al enviar el mensaje con EmailJS:', error)
      setEstado('error')
    }
  }

  return (
    <section>
      <h2>Contacto</h2>
      <div className="contacto">
        <form onSubmit={enviar} className="formulario">
          <label>Nombre</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Mensaje</label>
          <textarea
            rows="6"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            required
          />

          <button type="submit" disabled={estado === 'enviando'}>
            {estado === 'enviando' ? 'Enviando...' : 'Enviar mensaje'}
          </button>

          {estado === 'ok' && <p className="aviso">¡Mensaje enviado! Gracias 😊</p>}
          {estado === 'config-error' && (
            <p className="aviso error">Falta configurar EmailJS. Revisá las variables de entorno.</p>
          )}
          {estado === 'error' && (
            <p className="aviso error">No se pudo enviar. Probá de nuevo.</p>
          )}
        </form>

        <iframe
          className="mapa"
          title="Mapa"
          src="https://maps.google.com/maps?q=Plaza%209%20de%20Julio%2C%20Salta&output=embed"
          loading="lazy"
        ></iframe>
      </div>
    </section>
  )
}

export default Contacto
