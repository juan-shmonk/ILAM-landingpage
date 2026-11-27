import type { ReactNode } from 'react';

// Cada módulo lleva una miniatura que imita la pantalla real de ILAM, con datos de ejemplo.
function Modulo({ titulo, texto, clase = '', children }: { titulo: string; texto: string; clase?: string; children: ReactNode }) {
  return (
    <article className={`modulo ${clase}`}>
      <div className="modulo-mini" aria-hidden="true">{children}</div>
      <div className="modulo-texto">
        <h3>{titulo}</h3>
        <p>{texto}</p>
      </div>
    </article>
  );
}

export default function Modulos() {
  return (
    <div className="modulos">
      <Modulo clase="ancho" titulo="Revisa solo lo que cambió"
        texto="Cuando un alumno corrige una solicitud rechazada, Vinculación ve únicamente los datos que modificó: cómo estaban al rechazarla y cómo quedaron.">
        <div className="mini-tabla">
          <div className="mini-fila cabeza"><span>Dato</span><span>Cuando se rechazó</span><span>Ahora</span></div>
          <div className="mini-fila"><span>Teléfono del responsable</span><s>998 000 0001</s><b>998 999 8877</b></div>
          <div className="mini-fila"><span>Fecha de inicio</span><s>18/01/2027</s><b>01/02/2027</b></div>
          <div className="mini-fila"><span>Tipo de programa</span><s>Desarrollo de comunidad</s><b>Desarrollo de comunidad, Educación para adultos</b></div>
        </div>
      </Modulo>

      <Modulo titulo="Avisos de reenvío" texto="Una campana avisa a Vinculación en cuanto un alumno reenvía su solicitud corregida.">
        <div className="mini-aviso">
          <div className="campana"><span className="globo">1</span><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6zm-2 15a2 2 0 0 0 4 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg></div>
          <div className="mini-noti"><b>Ana Sofía</b> corrigió 3 datos y reenvió su solicitud.</div>
        </div>
      </Modulo>

      <Modulo titulo="Vacantes con cupo" texto="Las dependencias piden alumnos; Vinculación publica la vacante y los lugares se cierran solos al llenarse.">
        <div className="mini-vacante">
          <small>Municipio · Servicios Públicos</small>
          <b>Auxiliar de alumbrado público</b>
          <div className="cupo"><i style={{ width: '50%' }} /></div>
          <div className="mini-pie"><span className="etiqueta-ok">1 de 2 lugares libre</span><span className="mini-btn">Postularme</span></div>
        </div>
      </Modulo>

      <Modulo titulo="Panel de indicadores" texto="Cuántas solicitudes están aceptadas, por revisar o sin iniciar, por carrera, dependencia y periodo.">
        <div className="mini-panel">
          <div className="barra-estado"><i className="ok" style={{ flex: 46 }} /><i className="espera" style={{ flex: 28 }} /><i className="error" style={{ flex: 8 }} /><i className="gris" style={{ flex: 18 }} /></div>
          <ul>
            <li><span className="punto ok" />Aceptadas</li>
            <li><span className="punto espera" />Por revisar</li>
            <li><span className="punto error" />Rechazadas</li>
            <li><span className="punto gris" />Sin iniciar</li>
          </ul>
        </div>
      </Modulo>

      <Modulo titulo="Vista previa en tiempo real" texto="El alumno ve su formato llenándose mientras escribe, y una lista de lo que le falta antes de descargarlo.">
        <div className="mini-previa">
          <div className="mini-linea"><span>Programa:</span><em>Catálogo digital<i className="cursor" /></em></div>
          <div className="mini-linea"><span>Responsable:</span><em /></div>
          <div className="mini-falta">⚠ Faltan 2 datos para descargarlo</div>
        </div>
      </Modulo>

      <Modulo clase="franja" titulo="Catálogos propios" texto="Carreras, periodos, dependencias y titular de la oficina: los datos que usan tus formatos, en un solo lugar.">
        <div className="mini-chips"><span>Carreras</span><span>Periodos</span><span>Dependencias</span><span>Titular de la oficina</span></div>
      </Modulo>
    </div>
  );
}
