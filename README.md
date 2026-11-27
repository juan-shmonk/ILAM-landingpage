# ILAM · Landing page

Página de presentación de ILAM para departamentos de Vinculación y Servicio Social. Hecha con Vite, React y TypeScript.

## Trabajar en ella

```bash
npm install
npm run dev
```

Se abre en http://localhost:5173.

## Antes de publicar

Cambia el correo de contacto en `src/config.ts`. Mientras siga el de ejemplo, el formulario de "Agenda una demostración" avisa que falta configurarlo y no abre el correo.

## Desplegar en Vercel

Importa el repositorio en Vercel. Detecta Vite solo:

- Comando de compilación: `npm run build`
- Carpeta de salida: `dist`

## Estructura

- `src/App.tsx`: todas las secciones de la página y sus textos.
- `src/components/DemoEnVivo.tsx`: la animación de la portada (el alumno escribe y la solicitud se llena).
- `src/components/Calculadora.tsx`: la calculadora de formatos y horas con las cifras del visitante.
- `src/components/Modulos.tsx`: las miniaturas de los módulos de ILAM.
- `src/components/Contacto.tsx`: el formulario que arma el correo de solicitud.
- `src/estilos.css`: colores, tipografía y diseño.
- `public/`: el tucán de ILAM y el ícono.
