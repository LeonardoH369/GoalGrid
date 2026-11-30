# Modelo de negocio · hipótesis para Fase 5

## Propuesta de valor
GoalGrid permite convertir hasta 25 metas anuales en un tablero visual que se puede personalizar, consultar, marcar como completado e imprimir. Evita tener que diseñar una plantilla desde cero. El producto actual funciona sin cuenta y conserva los datos en el navegador.

El segmento inicial propuesto son estudiantes universitarios y personas que comienzan su vida profesional y prefieren una visión anual sencilla. Este segmento es una hipótesis de enfoque, no un hallazgo de entrevistas documentadas.

## Quién pagaría, cuánto y por qué
- **Usuario gratuito:** conserva el tablero local, colores, imágenes, seguimiento e impresión que ya existen.
- **Cliente potencial de pago:** una persona que necesite recuperar sus metas al cambiar de dispositivo y conservar tableros de varios años.
- **Oferta futura propuesta:** GoalGrid Plus, con sincronización entre dispositivos, respaldo remoto e historial anual. Estas funciones NO están implementadas.
- **Precio para validar:** **$199 MXN por año** por persona. Es una hipótesis académica elegida para probar disposición a pagar, no un precio validado ni una oferta activa.
- **Motivo de pago esperado:** continuidad y recuperación de la información. El diseño visual por sí solo todavía no demuestra disposición a pagar.

La aplicación actual sigue siendo gratuita. No se activan pagos, suscripciones, cuentas ni mensajes de compra.

## Modelo de ingresos y costos
Suscripción anual opcional para las capacidades futuras. Ejemplos aritméticos, no pronósticos:

| Suscriptores hipotéticos | Precio anual MXN | Ingreso bruto anual MXN |
|---:|---:|---:|
| 25 | 199 | 4,975 |
| 100 | 199 | 19,900 |
| 250 | 199 | 49,750 |

Ingreso bruto = suscriptores de pago × 199. No equivale a utilidad. Falta cotizar comisiones, impuestos, alojamiento comercial, base de datos, imágenes, respaldos, mantenimiento, soporte y adquisición de clientes. No existe evidencia de clientes de pago, ventas, conversión o rentabilidad.

## Cómo se validaría
Propuesta de experimento, aún no ejecutada:
1. Presentar la demostración a 8–10 personas del segmento y observar si crean y recuperan un tablero.
2. Preguntar por problemas reales al cambiar de dispositivo y por sus alternativas actuales. Evitar preguntas que sugieran la respuesta.
3. Mostrar el concepto de respaldo/sincronización y el precio de $199 MXN/año. Registrar quién lo elegiría y por qué, sin confundir intención con compra.
4. Medir uso a los 7 días con consentimiento. Si no aparece una necesidad recurrente de continuidad, revisar la oferta antes de construir el plan de pago.

Datos por registrar: tareas completadas, errores, retorno de uso, necesidad de respaldo e intención de pago. No se presentan porcentajes de validación porque no se ha ejecutado el experimento.

## Cómo escalaría
**Hoy:** aplicación estática distribuida en GitHub Pages. No hay servidor de aplicación ni base central. Los tableros permanecen en cada navegador. Esto simplifica la distribución, pero no resuelve respaldo ni sincronización.

**Si se valida el plan de pago:** proponer frontend Next.js, API Node.js/Express y MySQL, siguiendo las tecnologías preferidas por el usuario. Se añadirían autenticación y autorización por tablero, almacenamiento separado de imágenes, límites por usuario, respaldos y restauración comprobada. Las fotos no deberían guardarse en columnas de MySQL como base64. Esta arquitectura es una propuesta futura, no una migración realizada.

**Operación comercial:** migrar del prototipo a un alojamiento que permita el modelo comercial antes de vender el servicio. GitHub Pages restringe usar su alojamiento gratuito para un negocio en línea o SaaS comercial. Fuente oficial: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

**Crecimiento:** distribuir archivos estáticos mediante CDN, limitar y comprimir imágenes, paginar el historial, indexar las consultas por usuario/año y ajustar capacidad con métricas de tráfico, latencia, errores y costo por usuario activo. No se promete una cantidad de usuarios soportada sin una prueba de carga representativa.
