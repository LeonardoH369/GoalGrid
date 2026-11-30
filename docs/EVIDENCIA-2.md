# Evidencia 2 · Entrega final

## Producto y entrega
- App: https://leonardoh369.github.io/GoalGrid/
- Repositorio: https://github.com/LeonardoH369/GoalGrid
- Pitch previsto: 5 minutos con demostración de la app publicada.
- Se conserva el historial existente. No se reescriben commits ni se crean evidencias retroactivas.

## Mejoras finales solicitadas
- Imprimir / PDF: abre la impresión del navegador. Para obtener el archivo se elige Guardar como PDF, papel Carta y sin encabezados/pies del navegador.
- Imágenes: el control aparece directamente en cada celda y funciona también con metas pendientes. La imagen persiste al guardar/recargar y al completar/deshacer.
- El PDF incluye imágenes de metas pendientes y completadas.
- Se mantiene la validación de tipos, tamaño y datos, además de los colores y el estilo anteriores.
- Issue #21 documenta el problema y sus criterios. #15 y #16 corresponden a impresión.

## Evidencia de calidad
33 comprobaciones automatizadas en cuatro suites. Se añade una prueba que pulsa el botón, espera el selector de archivos y adjunta la imagen: no se limita a introducir archivos directamente en el campo oculto. También se comprueban persistencia, alternancia del completado, PDF carta y cancelación de una imagen en proceso al restablecer.

Los resultados se registran por entorno en test-results/local/ y test-results/public/. La validación pública se ejecuta después de integrar y desplegar. Las capturas de demostración usan datos ficticios y no acreditan usuarios reales.

## Usuario real
29/11/2026: Leonardo Hinojosa Castro, creador del proyecto, declara en la conversación que ya utiliza GoalGrid. Se registra como usuario y creador, no como participante externo. Es un uso autorreportado, sin verificación independiente. El detalle de acciones reales se incorpora únicamente cuando el usuario lo confirme, sin publicar el contenido privado de sus metas.

No se inventan número de usuarios, telemetría, sesiones, citas, satisfacción ni ingresos. El enunciado no excluye expresamente al creador como usuario, pero la aceptación de este criterio corresponde al panel.

## Continuidad después del panel
Mantener el repositorio y GitHub Pages disponibles. No se programa apagar el sitio al terminar la exposición. Revisar la URL antes de presentar y conservar una copia PDF de la demostración por si falla la conexión del aula. La continuidad no equivale a un SLA ni a monitoreo permanente.

## Pitch de 5 minutos
1. Problema: 35 s. Organizar metas anuales y volver a ellas para registrar avances.
2. Solución: 40 s. Tablero visual de 25 metas, edición, colores, imágenes, avance y guardado local.
3. Demo en producción: 90 s. Editar una meta de ejemplo, añadir imagen sin completarla, marcar/deshacer, guardar, recargar y mostrar Imprimir / PDF.
4. Valor y modelo: 60 s. Uso actual gratuito. Hipótesis de $199 MXN/año por futuras capacidades de respaldo, sincronización e historial. No están implementadas ni hay ventas comprobadas.
5. Evidencias: 45 s. Usuario creador con uso declarado, historial del repo, pruebas y limitaciones actuales.
6. Cierre: 30 s. Producto accesible y siguiente validación del servicio de respaldo.

Total: 300 segundos. Modelo completo y supuestos: MODELO-DE-NEGOCIO.md.
