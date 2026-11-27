// Datos de contacto que usan los botones de "Agenda una demostración".
// Cámbialos antes de publicar: mientras el correo sea el de ejemplo, el formulario avisa que falta configurarlo.
export const CONTACTO = {
  correo: 'contacto@ejemplo.com',
  asunto: 'Quiero una demostración de ILAM',
};

export const CONTACTO_CONFIGURADO = !CONTACTO.correo.endsWith('@ejemplo.com');
