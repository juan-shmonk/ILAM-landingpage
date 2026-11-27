import Calculadora from './components/Calculadora';
import Contacto from './components/Contacto';
import DemoEnVivo from './components/DemoEnVivo';
import Modulos from './components/Modulos';

const PASOS = [
  {
    quien: 'El alumno',
    titulo: 'Captura sus datos una sola vez',
    texto: 'Crea su cuenta, elige su vacante y llena sus datos con un asistente paso a paso. No avanza si le falta algo, y ve su formato llenándose mientras escribe.',
  },
  {
    quien: 'Vinculación',
    titulo: 'Revisa y decide',
    texto: 'Ve el estado de cada trámite en una lista. Acepta o rechaza con un motivo; si el alumno corrige, recibe un aviso con solo los datos que cambiaron.',
  },
  {
    quien: 'ILAM',
    titulo: 'Genera los formatos',
    texto: 'Los seis documentos oficiales salen en Word, llenos y listos para imprimir y firmar, a partir de las plantillas de tu institución.',
  },
];

const FASES = [
  { nombre: 'Al iniciar el trámite', nota: 'Antes de que Vinculación acepte la solicitud', formatos: ['Hoja de datos', 'Solicitud de servicio social'] },
  { nombre: 'Al aceptar la solicitud', nota: 'Se habilitan cuando la solicitud está aceptada', formatos: ['Carta de asignación', 'Tarjeta de control', 'Carta compromiso', 'Plan de trabajo'] },
];

const PREGUNTAS = [
  {
    p: '¿Funciona con los formatos de nuestra institución?',
    r: 'Sí. Cada documento se genera a partir de una plantilla de Word, así que se adapta al diseño y los campos de tus formatos oficiales.',
  },
  {
    p: '¿Los alumnos necesitan capacitación?',
    r: 'El asistente los guía paso a paso, les dice qué les falta y no los deja avanzar con datos incompletos. Pueden crear su propia cuenta desde la pantalla de inicio de sesión.',
  },
  {
    p: '¿Qué pasa si un alumno se equivoca?',
    r: 'Vinculación rechaza la solicitud con un motivo. El alumno lo ve, corrige y la reenvía; Vinculación recibe un aviso y revisa solo lo que cambió.',
  },
  {
    p: '¿Quién captura los créditos y el semestre?',
    r: 'Vinculación. Los datos académicos deciden si el alumno puede iniciar su servicio, por eso solo la oficina los registra.',
  },
  {
    p: '¿Dónde se guarda la información?',
    r: 'En su propia base de datos PostgreSQL. Lo revisamos contigo en la demostración, junto con la infraestructura de tu institución.',
  },
];

function Logo() {
  return (
    <a className="logo" href="#inicio" aria-label="ILAM, inicio">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#13213f" />
        <path d="M19 12h19l9 9v27a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="#f6f2ea" />
        <path d="M21 27h18M21 33h14M21 39h10" stroke="#285294" strokeWidth="3" strokeLinecap="round" />
        <circle cx="44" cy="45" r="11" fill="#1f7a4d" stroke="#13213f" strokeWidth="3" />
        <path d="M39 45l3.5 3.5L49 42" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      ILAM
    </a>
  );
}

export default function App() {
  return (
    <>
      <a className="saltar" href="#contenido">Ir al contenido</a>
      <header className="nav">
        <div className="contenedor nav-interior">
          <Logo />
          <nav aria-label="Secciones">
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#modulos">Módulos</a>
            <a href="#formatos">Formatos</a>
            <a href="#preguntas">Preguntas</a>
          </nav>
          <a className="boton boton-marino" href="#demo">Agenda una demo</a>
        </div>
      </header>

      <main id="contenido">
        {/* ---------- Portada ---------- */}
        <section className="portada" id="inicio">
          <div className="contenedor portada-interior">
            <div className="portada-texto">
              <p className="antetitulo">Para departamentos de Vinculación y Servicio Social</p>
              <h1>Seis formatos por alumno. <span className="subrayado">Una sola captura.</span></h1>
              <p className="entrada">
                ILAM saca el servicio social de tu institución del papeleo manual: el alumno registra sus datos,
                Vinculación revisa y los documentos oficiales salen en Word, listos para firmar.
              </p>
              <div className="acciones">
                <a className="boton boton-pico" href="#demo">Agenda una demostración</a>
                <a className="boton boton-texto" href="#como-funciona">Ver cómo funciona ↓</a>
              </div>
              <ul className="portada-datos">
                <li><b>6</b> formatos oficiales generados en Word</li>
                <li><b>0</b> capturas dobles de los datos del alumno</li>
                <li><b>1</b> pantalla con el estado de cada trámite</li>
              </ul>
            </div>
            <DemoEnVivo />
          </div>
        </section>

        {/* ---------- El problema ---------- */}
        <section className="seccion papel" id="problema">
          <div className="contenedor">
            <p className="antetitulo">El inicio de cada periodo</p>
            <h2>Los mismos datos, copiados seis veces por alumno.</h2>
            <p className="entrada angosta">
              Hoja de datos, solicitud, carta de asignación, tarjeta de control, carta compromiso y plan de trabajo.
              Cada uno se llena, se revisa y, si hay un error, se vuelve a hacer. Calcula lo que eso significa en tu departamento.
            </p>
            <Calculadora />
          </div>
        </section>

        {/* ---------- Cómo funciona ---------- */}
        <section className="seccion" id="como-funciona">
          <div className="contenedor">
            <p className="antetitulo">Cómo funciona</p>
            <h2>Cada quien hace su parte. Los formatos se hacen solos.</h2>
            <ol className="pasos">
              {PASOS.map((p, i) => (
                <li key={p.titulo} className="paso">
                  <span className="paso-numero">{String(i + 1).padStart(2, '0')}</span>
                  <span className="paso-quien">{p.quien}</span>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Módulos ---------- */}
        <section className="seccion oscura" id="modulos">
          <div className="contenedor">
            <p className="antetitulo">Módulos</p>
            <h2>Lo que Vinculación deja de hacer a mano.</h2>
            <Modulos />
          </div>
        </section>

        {/* ---------- Los seis formatos ---------- */}
        <section className="seccion papel" id="formatos">
          <div className="contenedor formatos-interior">
            <div>
              <p className="antetitulo">Los seis formatos</p>
              <h2>Del primer día a la carta compromiso.</h2>
              <p className="entrada">
                ILAM sigue las dos fases del trámite. Los formatos de la segunda fase se habilitan solos cuando Vinculación acepta la solicitud.
              </p>
            </div>
            <div className="fases">
              {FASES.map((f) => (
                <div key={f.nombre} className="fase">
                  <h3>{f.nombre}</h3>
                  <p>{f.nota}</p>
                  <ul className="pila">
                    {f.formatos.map((nombre) => (
                      <li key={nombre}><span className="docx">W</span>{nombre}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Para quién ---------- */}
        <section className="seccion" id="para-quien">
          <div className="contenedor">
            <p className="antetitulo">Para quién</p>
            <h2>Pensado para la oficina que hace el trabajo.</h2>
            <div className="perfiles">
              <article className="perfil principal">
                <span className="perfil-etiqueta">Vinculación y Servicio Social</span>
                <h3>Deja de capturar. Empieza a revisar.</h3>
                <p>Los alumnos llenan sus propios datos y la oficina se concentra en validar, aceptar y dar seguimiento.</p>
              </article>
              <article className="perfil">
                <span className="perfil-etiqueta">Dirección</span>
                <h3>La cifra, cuando la piden.</h3>
                <p>Un panel con el estado de las solicitudes por carrera, dependencia y periodo, sin contar expedientes.</p>
              </article>
              <article className="perfil">
                <span className="perfil-etiqueta">Alumnos</span>
                <h3>Saben qué les falta.</h3>
                <p>Un asistente les dice qué capturar, en qué va su trámite y por qué se rechazó si hay que corregir.</p>
              </article>
            </div>
          </div>
        </section>

        {/* ---------- Origen ---------- */}
        <section className="seccion origen">
          <div className="contenedor origen-interior">
            <img src="/tucan-saludo.webp" alt="El tucán de ILAM saludando" width="280" height="347" loading="lazy" />
            <div>
              <p className="antetitulo">Hecho en Cancún</p>
              <h2>Nació de un proceso real, no de una plantilla.</h2>
              <p className="entrada">
                ILAM se desarrolló en el TecNM Campus Cancún a partir del proceso de servicio social del Departamento de Vinculación:
                sus seis formatos, sus revisiones y sus correcciones. Por eso habla el idioma de tu oficina.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- Preguntas ---------- */}
        <section className="seccion papel" id="preguntas">
          <div className="contenedor angosto">
            <p className="antetitulo">Preguntas frecuentes</p>
            <h2>Antes de decidir.</h2>
            <div className="preguntas">
              {PREGUNTAS.map((x) => (
                <details key={x.p}>
                  <summary>{x.p}</summary>
                  <p>{x.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Demostración ---------- */}
        <section className="seccion cierre" id="demo">
          <div className="contenedor cierre-interior">
            <div>
              <p className="antetitulo">Agenda una demostración</p>
              <h2>Te lo mostramos con los formatos de tu institución.</h2>
              <p className="entrada">Cuéntanos de tu departamento y preparamos una demostración con tu proceso de servicio social.</p>
              <img className="cierre-tucan" src="/tucan-explica.webp" alt="" width="220" height="307" loading="lazy" />
            </div>
            <Contacto />
          </div>
        </section>
      </main>

      <footer className="pie">
        <div className="contenedor pie-interior">
          <Logo />
          <p>El servicio social de tu institución, sin papeleo manual.</p>
          <p className="pie-legal">© 2026 ILAM · Desarrollado en el TecNM Campus Cancún</p>
        </div>
      </footer>
    </>
  );
}
