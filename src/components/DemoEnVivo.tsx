import { useEffect, useState } from 'react';

// Lo que "escribe" el alumno en la demostración. Son datos ficticios.
const CAMPOS = [
  { etiqueta: 'Nombre', valor: 'Ana Sofía Ejemplo Núñez' },
  { etiqueta: 'Carrera', valor: 'Ing. en Sistemas Computacionales' },
  { etiqueta: 'Dependencia', valor: 'Fundación Costa Azul A.C.' },
  { etiqueta: 'Programa', valor: 'Catálogo digital del museo' },
  { etiqueta: 'Periodo', valor: 'Enero–Junio 2027' },
];
const FORMATOS = ['Hoja de datos', 'Solicitud', 'Carta de asignación', 'Tarjeta de control', 'Carta compromiso', 'Plan de trabajo'];
const TOTAL = CAMPOS.reduce((n, c) => n + c.valor.length, 0);

// Pasos de la animación: primero se teclea letra por letra, luego aparece el sello y se generan los formatos.
const PASO_SELLO = TOTAL + 6;
const PASO_FIN = PASO_SELLO + 6 + FORMATOS.length * 3 + 22;

function useMovimientoReducido() {
  const [reducido, setReducido] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cambiar = () => setReducido(m.matches);
    m.addEventListener('change', cambiar);
    return () => m.removeEventListener('change', cambiar);
  }, []);
  return reducido;
}

export default function DemoEnVivo() {
  const reducido = useMovimientoReducido();
  const [paso, setPaso] = useState(0);

  useEffect(() => {
    if (reducido) return;
    const reloj = window.setInterval(() => setPaso((p) => (p >= PASO_FIN ? 0 : p + 1)), 55);
    return () => clearInterval(reloj);
  }, [reducido]);

  const actual = reducido ? PASO_FIN : paso;
  let restantes = Math.min(actual, TOTAL);
  const escritos = CAMPOS.map((c) => {
    const n = Math.min(restantes, c.valor.length);
    restantes -= n;
    return c.valor.slice(0, n);
  });
  const activo = escritos.findIndex((t, i) => t.length < CAMPOS[i].valor.length);
  const sellado = actual >= PASO_SELLO;
  const generados = sellado ? Math.max(0, Math.floor((actual - PASO_SELLO - 6) / 3)) : 0;

  return (
    <div className="demo" aria-label="Demostración: mientras el alumno escribe, la solicitud se llena sola" role="img">
      <div className="demo-alumno" aria-hidden="true">
        <div className="demo-barra"><span /><span /><span /><b>Paso 3 de 7 · Tu programa</b></div>
        {CAMPOS.map((c, i) => (
          <div key={c.etiqueta} className={`demo-campo ${i === activo ? 'activo' : ''}`}>
            <small>{c.etiqueta}</small>
            <div>{escritos[i]}{i === activo && <i className="cursor" />}</div>
          </div>
        ))}
        <div className="demo-boton">Siguiente →</div>
      </div>

      <div className="demo-hoja" aria-hidden="true">
        <div className="hoja-encabezado">
          <span>DEPARTAMENTO DE VINCULACIÓN</span>
          <strong>Solicitud de servicio social</strong>
        </div>
        {CAMPOS.map((c, i) => (
          <div key={c.etiqueta} className="hoja-linea">
            <span>{c.etiqueta}:</span>
            <em className={escritos[i] ? 'lleno' : ''}>{escritos[i]}</em>
          </div>
        ))}
        <div className="hoja-firmas"><span>Firma del alumno</span><span>Vo. Bo. Vinculación</span></div>
        <div className={`sello ${sellado ? 'puesto' : ''}`}>ACEPTADA</div>
      </div>

      <ul className="demo-formatos" aria-hidden="true">
        {FORMATOS.map((f, i) => (
          <li key={f} className={i < generados ? 'listo' : ''}><span className="docx">W</span>{f}</li>
        ))}
      </ul>
    </div>
  );
}
