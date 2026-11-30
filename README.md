# GoalGrid

[Aplicación pública](https://leonardoh369.github.io/GoalGrid/) · [Project Board](https://github.com/users/LeonardoH369/projects/5/views/1)

Tablero anual de 25 metas con edición de texto, frase opcional, colores y plantillas, completado, progreso e imágenes locales. Guarda y recupera tus datos en el mismo navegador. Pulsa **Imprimir / PDF** para imprimir los cambios actuales o elegir **Guardar como PDF** en el navegador. En el diálogo de impresión selecciona Carta y desactiva encabezados/pies del navegador.

## Desarrollo
La aplicación utiliza HTML, CSS y JavaScript y no requiere compilación ni dependencias en producción. Para abrirla localmente puedes servir esta carpeta con un servidor estático.

## Pruebas automáticas
Requiere Node.js 22 o posterior. Las dependencias son herramientas de desarrollo:

```sh
npm ci --ignore-scripts
npm test
```

En Windows las pruebas usan Chrome instalado. En Linux/CI prepara Chromium con `npx playwright install --with-deps chromium`. `PLAYWRIGHT_CHANNEL` permite elegir el navegador instalado. El ejecutor abre un servidor temporal limitado a los archivos públicos y lo cierra al terminar.

Después de publicar, ejecuta `npm run test:public`. Son 33 comprobaciones en cuatro suites. Los resultados, capturas y PDF se guardan en `test-results/local/` o `test-results/public/` y no se versionan. GitHub Actions ejecuta las pruebas en pushes y PR y conserva sus artefactos 14 días.

## Entregas y alcance
- [Sprint 1](docs/SPRINT-1.md): creación y persistencia del tablero.
- [Sprint 2 / Fase 4](docs/SPRINT-2.md): seguimiento y feedback aplicado.
- [Sprint 3 / Fase 5](docs/FASE-5.md): pulido, impresión y automatización.
- [Evidencia 2 / Entrega final](docs/EVIDENCIA-2.md): PDF, imágenes y pitch de cinco minutos.
- [Modelo de negocio](docs/MODELO-DE-NEGOCIO.md): propuesta de valor, precio hipotético y escalamiento futuro.

Los datos e imágenes permanecen en este navegador. Borrar sus datos elimina el tablero. No existen cuentas, sincronización, respaldo remoto ni cobros. El plan de pago descrito es una hipótesis académica, no una función disponible.
