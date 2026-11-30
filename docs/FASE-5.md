# Fase 5 · Sprint 3

## Sprint Goal
Pulir la impresión de las 25 metas, automatizar los flujos críticos y explicar una propuesta de valor y un modelo de negocio que distingan producto actual de hipótesis futuras.

## Alcance de la instrucción
La captura de Fase 5 pide pulido, testing automatizado sobre flujos principales, producto estable en producción y propuesta de valor/modelo de negocio. El usuario confirmó que no hay otra rúbrica y que lo presentará en la próxima clase. La entrega se prepara como presentación editable con notas para exponer.

## Incremento
- #15: botón Imprimir tablero y compatibilidad con el comando de impresión del navegador.
- #16: vista de impresión de 25 celdas en cuadrícula de 5 × 5, tamaño carta y una sola página.
- Se imprimen texto, frase, colores, completado e imágenes de las metas completadas. Se usan los cambios actuales, incluso sin guardarlos.
- La vista impresa compacta espacios y saltos de línea. Reduce el tamaño de texto en celdas muy extensas para conservar una hoja. No cambia el contenido guardado.
- Error claro en español cuando un archivo con extensión de imagen no se puede decodificar. Se permite reintentar.
- Pruebas reproducibles con dependencias fijadas, servidor temporal de archivos públicos y cierre automático.
- GitHub Actions ejecuta las suites en push y PR. Guarda resultados, capturas y PDF como artefacto por 14 días.

## Flujos y pruebas
| Suite | Comprobaciones | Cobertura |
|---|---:|---|
| acceptance.cjs | 10 | 25 metas, año, edición segura, colores/HEX, guardado, recuperación, errores de almacenamiento, teclado y móvil. |
| sprint2.cjs | 10 | Completado/estrella/progreso, imágenes, plantillas, restablecer, migración del guardado anterior y cambio de año. |
| sprint3.cjs | 8 | Impresión de cambios sin guardar, teclado, imagen dañada/reintento, PDF carta de una página, 25 textos/imágenes sin desbordamiento, controles ocultos, conservación de datos y móvil de 320px. |
| Total | 28 | Flujos críticos de creación, seguimiento, persistencia e impresión. |

Ejecución local: `npm ci --ignore-scripts` y `npm test`. En Windows se usa Chrome instalado. En Linux/CI se instala Chromium para las pruebas mediante `npx playwright install --with-deps chromium`. La aplicación publicada no requiere estas dependencias.

Ejecución pública: `npm run test:public`, después de publicar. Cada ejecución escribe su URL, fecha real y resultados en `test-results/local/` o `test-results/public/`. Las sesiones de prueba están aisladas del navegador personal del usuario.

Documentación oficial del flujo de automatización: https://playwright.dev/docs/ci

## Qué demuestra la verificación
Una ejecución aprobada demuestra los casos ejercitados en ese navegador y esa versión. No demuestra disponibilidad continua, ausencia de todo error, seguridad completa ni capacidad concurrente. La verificación pública y la ejecución de GitHub se registran con sus enlaces y resultados reales en la entrega. No se reutilizan resultados de Fase 4 como si fueran actuales.

## Review y retrospectiva técnica
El incremento completa el flujo pendiente de impresión y hace repetibles las comprobaciones anteriores. Se conserva la experiencia y la paleta del Sprint 2.

Lo que funcionó: reutilizar las suites previas y separar resultados por entorno. La impresión usa una copia de solo lectura, evitando alterar el tablero.

Dificultad: 25 metas con textos extensos e imágenes tienen poco espacio en una hoja carta. Se comprobó el caso de 180 caracteres por celda y una imagen en cada meta. La vista impresa usa composición compacta para ese caso.

Siguiente paso propuesto: validación con usuarios de la versión pulida y de la necesidad de respaldo/sincronización. No se afirma que esta ronda se haya realizado.

Modelo comercial, supuestos, costos y escalamiento: [Modelo de negocio](MODELO-DE-NEGOCIO.md).
## Registro comprobado del Sprint 3
- 28/11/2026: 28 comprobaciones aprobadas en Chrome local sobre el commit 214a170.
- 28/11/2026: 28 comprobaciones aprobadas en Chromium/Linux mediante GitHub Actions: https://github.com/LeonardoH369/GoalGrid/actions/runs/46206492651
- La ejecución remota conserva capturas, JSON de resultados y PDF del tablero como artefacto durante 14 días.
