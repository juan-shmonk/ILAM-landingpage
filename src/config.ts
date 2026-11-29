// Datos de contacto que usan los botones de "Agenda una demostración".
// Cámbialos antes de publicar: mientras el correo sea el de ejemplo, el formulario avisa que falta configurarlo.
export const CONTACTO = {
  correo: 'juan-deuscristiano@outlook.es',
  asunto: 'Quiero una demostración de ILAM',
};

export const CONTACTO_CONFIGURADO = !CONTACTO.correo.endsWith('@ejemplo.com');

// ID de medición de Google Analytics 4 (Administrar → Flujos de datos → Web). Formato: G-XXXXXXXXXX
export const GA_ID = 'G-S3VM18BZ9X';
