# Tests de campo — Medicina del Deporte (UdeA)

Página web con las proformas de tests de campo de Medicina del Deporte y la Actividad Física: valoración pre-test, PAR-Q, consentimiento informado con firma digital, hoja de registro y cálculo automático del resultado.

**Todo funciona dentro del navegador de quien la usa.** No hay servidor ni base de datos: ningún dato ingresado se envía ni se almacena en ningún lugar. La única excepción es la proforma antropométrica ISAK, que guarda los datos en el propio navegador y, si quien la usa conecta su cuenta de Google, en una hoja de cálculo de su propio Drive (ver «Guardado de datos en la proforma ISAK»). La información solo existe en pantalla mientras dura la prueba, y la única copia que queda es el PDF que se descarga al finalizar.

## Tests incluidos

**Test de caminata de 1 milla (Rockport Walk Test)**, siguiendo el artículo de Kline y cols. (1987) para la estimación del VO₂máx, y la fórmula de Tanaka, Monahan & Seals (2001) para la FC máxima estimada (208 − 0,7 × edad). 
**Test de Bruce en cinta ergométrica (laboratorio)**, siguiendo el artículo de Bruce, Kusumi y Hosmer (1973, *Am Heart J* 85(4):546-62): protocolo multiestadio de 7 estadios de 3 minutos, estimación del VO₂máx por la duración total (ecuación 7, personas sanas: 6,70 − 2,82 × sexo + 0,056 × duración en segundos; sexo 1 = hombre, 2 = mujer), campo opcional de VO₂máx directo (ergoespirometría), deterioro aeróbico funcional (FAI, ecuaciones 1 y 3 a 6) y un análisis simple de la respuesta tensora al ejercicio (TAS/TAD de reposo vs. estadios y fin de la prueba, según los criterios de terminación del ACSM: caída de TAS ≥10 mmHg pese al incremento de carga, o respuesta hipertensiva exagerada). No incluye la ecuación 8 (hombres con enfermedad cardiovascular).
**Tasa de sudoración e hidratación**, siguiendo el método de cambio de peso corporal del ACSM (Sawka y cols., 2007, *Med Sci Sports Exerc* 39(2):377-390): pérdida de sudor (L) = peso pre-ejercicio − peso post-ejercicio + líquido ingerido − orina durante el ejercicio (asumiendo 1 kg ≈ 1 L de agua), tasa de sudoración (L/h) = pérdida de sudor ÷ duración del ejercicio. Clasifica el grado de deshidratación por el % de peso corporal perdido (umbral de 2 % del ACSM) y da dos recomendaciones de hidratación: el volumen por hora para una próxima sesión similar, y el volumen de rehidratación inmediatamente posterior a la sesión (≈150 % del déficit de peso, con sodio), siguiendo a Shirreffs, Taylor, Leiper y Maughan (1996, *Med Sci Sports Exerc* 28(10):1260-1271).
**Proforma antropométrica ISAK**, con selector de **perfil restringido** (ISAK nivel 1: masa, talla, talla sentado, envergadura, 8 pliegues, 5 perímetros y 3 diámetros) o **perfil completo** (ISAK nivel 2: además 8 perímetros, 9 longitudes y alturas y 6 diámetros, con fraccionamiento en 5 componentes de Kerr, 1988), con 1.ª y 2.ª toma y 3.ª toma automática cuando la diferencia supera el 5 % (pliegues) o el 1 % (resto); valor final = media de dos o mediana de tres. Calcula IMC, Σ6 y Σ8 pliegues, perímetros corregidos, índices cintura/talla, cintura/cadera y córmico, masa ósea (Rocha), somatotipo de Heath-Carter con somatocarta, puntuaciones Z del Phantom (Ross y Wilson), % de grasa con Yuhasz-Carter, Faulkner, Durnin-Womersley, Withers, Jackson-Pollock-Ward (mujeres) y Evans, el error técnico de medición y el historial del paciente. **Es la única página que guarda datos** (ver más abajo).

El formulario incluye:

- Lista de chequeo de material y preparación, tanto para el examinador como para el participante.
- Valoración pre-test (datos del participante, antecedentes, signos vitales basales) y PAR-Q.
- Consentimiento informado con firma digital del participante.
- Firma digital y registro médico (RM) del examinador: quien use el formulario dibuja su propia firma y escribe su RM, que quedan junto a los del participante en ambos documentos. No hay ninguna firma precargada: cada examinador firma con la suya.
- Cálculo automático del VO₂máx (en L/min y en ml·kg⁻¹·min⁻¹) a partir de peso, edad, sexo, tiempo de caminata y frecuencia cardíaca del último cuarto de milla.
- Generación de dos documentos en PDF: el consentimiento informado firmado y el reporte completo del test, con el nombre del paciente incluido automáticamente en el nombre del archivo descargado.

## Archivos del proyecto

- `index.html` — catálogo/portada con la lista de tests.
- `milla.html` — el formulario del test de la milla (lista de chequeo, valoración, PAR-Q, consentimiento y hoja de registro).
- `bruce.html` — el formulario del test de Bruce (misma estructura; la hoja de registro es una tabla por estadios con FC, TA, Borg y ECG/síntomas, más 5 minutos de recuperación).
- `sudoracion.html` — el formulario de tasa de sudoración e hidratación (lista de chequeo, datos de la sesión, consentimiento informado y hoja de registro con peso pre/post, líquido ingerido, orina y duración del ejercicio).
- `antropometria-isak.html` — la proforma ISAK por pestañas (paciente, básicas, pliegues, perímetros, longitudes en el perfil completo, diámetros, resultados e informe).
- `jspdf.umd.min.js` — librería para generar los PDF (no requiere internet).
- `logo-header.png` — logo a color, usado en la cabecera de la página (catálogo y formulario).
- `logo-pdf.png` — logo en versión monocromática, usado en la barra lateral de los PDF (reporte y consentimiento).
- `favicon.ico` y `favicon.png` — ícono de la pestaña del navegador (insignia circular del logo).
- `formula-vo2-lmin.png` y `formula-vo2-relativo.png` — las dos ecuaciones de Kline y cols. (1987), tipografiadas en notación matemática (TeX), tal como aparecen en la página junto al formulario.
- `formula-bruce-vo2.png`, `formula-bruce-fai.png` y `formula-bruce-pred.png` — las ecuaciones 7, 1 y 3 a 6 de Bruce y cols. (1973), tipografiadas en TeX (KaTeX) con el mismo estilo que las de la milla.
- `foto-autor.jpg` — foto usada en la sección "Acerca del autor" del catálogo.

El código hace referencia a estos archivos por su nombre exacto, así que no deben renombrarse.

## Guardado de datos en la proforma ISAK

A diferencia de los demás tests, `antropometria-isak.html` guarda los datos para poder completar una evaluación en varias sesiones y consultar el historial de cada paciente:

- **En el navegador** (`localStorage`): cada cambio se guarda solo en el equipo donde se está usando la página.
- **En el Google Drive de cada usuario** (opcional): con «Conectar con Google» (botón ⚙) cada persona inicia sesión con su cuenta y la página crea una hoja de cálculo en su propio Drive; «Sincronizar» sube los cambios y trae los de sus otros equipos. La página usa el permiso mínimo `drive.file` (solo ve la hoja que ella creó) y los datos de cada usuario quedan únicamente en su Drive. El ID de cliente OAuth (`GOOGLE_CLIENT_ID` en `antropometria-isak.html`) es público y solo identifica la página ante Google.
- **Respaldo en archivo** (.json) para exportar o importar los datos sin Google Sheets.

## Nota sobre los PDF descargables

Los botones "Descargar consentimiento informado (PDF)" y "Descargar reporte del test (PDF)" generan el archivo directamente en el navegador de quien esté usando la página — nadie más ve esos datos, ni siquiera el examinador, a menos que la persona comparta el PDF descargado. El nombre del archivo incluye automáticamente el nombre del paciente (por ejemplo `reporte_test_milla_Juan_Perez.pdf`), sin tildes ni caracteres especiales, para facilitar su identificación y archivo. Esta generación de PDF requiere que la página se sirva desde un servidor web (no al abrir `milla.html` haciendo doble clic directamente en el computador).
