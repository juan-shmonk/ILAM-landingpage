import { useState, type FormEvent } from 'react';
import { evento } from '../analitica';
import { CONTACTO, CONTACTO_CONFIGURADO } from '../config';

// Sin servidor propio: el formulario arma un correo con los datos y lo abre en el programa de correo del visitante.
export default function Contacto() {
  const [v, setV] = useState({ nombre: '', institucion: '', cargo: '', alumnos: '' });
  const [aviso, setAviso] = useState('');
  const campo = (k: keyof typeof v) => ({ value: v[k], onChange: (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value }) });

  function enviar(ev: FormEvent) {
    ev.preventDefault();
    evento('generate_lead', { formulario: 'demo' }); // solo el evento: no se envían los datos que escribió la persona
    if (!CONTACTO_CONFIGURADO) {
      setAviso('El correo de contacto aún no está configurado en este sitio.');
      return;
    }
    const cuerpo = [
      `Nombre: ${v.nombre}`,
      `Institución: ${v.institucion}`,
      `Cargo: ${v.cargo}`,
      `Alumnos en servicio social por periodo (aprox.): ${v.alumnos || 'sin dato'}`,
      '',
      'Me interesa una demostración de ILAM con los formatos de nuestra institución.',
    ].join('\n');
    window.location.href = `mailto:${CONTACTO.correo}?subject=${encodeURIComponent(CONTACTO.asunto)}&body=${encodeURIComponent(cuerpo)}`;
    setAviso('Abrimos tu programa de correo con la solicitud lista. Solo pulsa enviar.');
  }

  return (
    <form className="contacto-form" onSubmit={enviar}>
      <label>Tu nombre<input {...campo('nombre')} required autoComplete="name" /></label>
      <label>Institución<input {...campo('institucion')} required autoComplete="organization" placeholder="Ej. Tecnológico de…" /></label>
      <label>Cargo<input {...campo('cargo')} autoComplete="organization-title" placeholder="Ej. Jefatura" /></label>
      <label>Alumnos por periodo<input {...campo('alumnos')} inputMode="numeric" placeholder="Aproximado" /></label>
      <button type="submit" className="boton boton-pico ancho">Solicitar demostración</button>
      {aviso && <p className="contacto-aviso" role="status">{aviso}</p>}
    </form>
  );
}
