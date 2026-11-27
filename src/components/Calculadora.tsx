import { useId, useState } from 'react';

const FORMATOS_POR_ALUMNO = 6;
const numero = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 0 });

// La cuenta usa solo las cifras que pone el visitante: no prometemos un ahorro que no hemos medido.
export default function Calculadora() {
  const [alumnos, setAlumnos] = useState(150);
  const [minutos, setMinutos] = useState(10);
  const idAlumnos = useId();
  const idMinutos = useId();
  const formatos = alumnos * FORMATOS_POR_ALUMNO;
  const horas = (formatos * minutos) / 60;
  const jornadas = horas / 8;

  return (
    <div className="calculadora">
      <div className="calc-entradas">
        <label htmlFor={idAlumnos}>
          <span>Alumnos en servicio social por periodo</span>
          <output>{numero.format(alumnos)}</output>
        </label>
        <input id={idAlumnos} type="range" min={10} max={800} step={10} value={alumnos} onChange={(e) => setAlumnos(Number(e.target.value))} />
        <label htmlFor={idMinutos}>
          <span>Minutos para llenar y revisar cada formato a mano</span>
          <output>{minutos} min</output>
        </label>
        <input id={idMinutos} type="range" min={2} max={40} step={1} value={minutos} onChange={(e) => setMinutos(Number(e.target.value))} />
        <p className="calc-nota">Mueve los controles con las cifras de tu departamento. Los valores iniciales son solo un ejemplo.</p>
      </div>
      <div className="calc-resultado" aria-live="polite">
        <div>
          <strong>{numero.format(formatos)}</strong>
          <span>formatos por periodo<br />({alumnos} alumnos × 6 formatos)</span>
        </div>
        <div className="calc-horas">
          <strong>{numero.format(horas)} h</strong>
          <span>de captura y revisión manual, unas {numero.format(jornadas)} jornadas de 8 horas</span>
        </div>
        <p>Con ILAM, cada alumno captura sus propios datos y los seis formatos se generan solos. Vinculación solo registra los datos académicos y revisa.</p>
      </div>
    </div>
  );
}
