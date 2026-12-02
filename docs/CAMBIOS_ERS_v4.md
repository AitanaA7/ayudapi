# Cambios ERS v4 y alineación de la app

Revisión del 1/12/2026. Este documento resume:

1. Qué se modificó en la ERS (`docs/AyudAPI_ERS_v4.docx`, versión 4 del historial).
2. Qué se modificó en el repositorio para que la app coincida con la ERS (rama `fix/ers-alineacion-perfil`, creada desde `feature/modulo-medico-base` @ `d92e403`).

---

## 1. Cambios en la ERS

### Puntos de la revisión y dónde quedaron resueltos

| Punto de la revisión | Resolución en la ERS |
|---|---|
| Aclarar definiciones usadas en los RNF; diferenciar Datos Críticos y Datos Sensibles | Sección 4: definiciones de **Perfil Público**, **Datos Críticos** y **Datos Sensibles** (Cifrados / de Acceso Restringido). Sección 13.3: párrafo introductorio que remite a la Sección 4; RNF-AF-02, RNF-SEG-02 y RNF-LEG-01 usan esas definiciones. |
| Especificar los inputs de formularios como RF (obligatorio, persistencia, cifrado) | RF-PAC-04 a RF-PAC-08 y RF-AUT-03. **Tabla 13.2-A** (22 campos del asistente del paciente) y **Tabla 13.2-C** (formularios de vinculación de rol paciente / médico / institución). |
| Unificar «patología» (ERS) y «condición» (app); detallar la medicación habitual | Se usa **«condición médica»** en todo el documento (definición en Sección 4, con su correspondencia con los campos `alergias` y `patologias` de la API). Medicación habitual con **nombre, dosis y frecuencia** (RF-PAC-06). |
| Detallar 3 atributos de los Contactos de Emergencia | RF-PAC-07 y definición en Sección 4: **nombre completo, relación y teléfono**. |
| Agregar los estudios médicos | RF-PAC-08 (tipo, archivo, descripción; listar, ver y eliminar) y definición en Sección 4. |
| Detallar los 4 permisos de Privacidad; los Requeridos como RF | RF-PAC-09 y **Tabla 13.2-B** (valor por defecto y si se pueden desactivar). **RF-PAC-10**: permisos requeridos no desactivables. |
| Aclarar en el formulario qué datos son del Perfil Público | **RF-PAC-11** y columna «Perfil Público» de la Tabla 13.2-A. |
| Quitar «paramédicos certificados» | «Personal de salud certificado» → **Médico verificado** (Sección 4); «Médico/Enfermero» → «Médico» (Sección 9). |
| Perfil del médico con SISA: búsqueda por DNI, sin matrícula (RF-AUT-03) | RF-AUT-03 reescrito; se quitó la matrícula de las secciones 3.3, 7.1, 7.2, 7.8, 8, 12.2 y 13.1. |
| Código de invitación como RF | **RF-AUT-06**: obligatorio para institución, vía alternativa a SISA para médico. |

### Detalle por sección

- **Historial de versiones:** número 3 en la fila del 17/10/2026 y nueva fila **versión 4** (1/12/2026).
- **Secciones 2, 3.2, 7.2, 8, 13.1, 13.2 y 13.3:** «patología/s» → «condición/es médica/s». En la Sección 13.1 se conserva `patologias[]` por ser el nombre del campo de la API.
- **3.3:** el servicio de autenticación verifica profesionales por DNI y valida códigos de invitación.
- **4. Términos y Definiciones:**
  - «Personal de salud certificado» → **Médico verificado**.
  - «Nivel 1» → Perfil Público con Datos Críticos.
  - Nuevas: Perfil Público, Datos Críticos, Datos Sensibles, Condición médica, Medicación habitual, Contacto de emergencia (ICE), Estudio médico, Permiso Requerido, Código de invitación.
- **7.1:** padrón SISA/REFEPS con búsqueda por DNI (antes «DNI + matrícula + jurisdicción» y «triple clave»).
- **7.2:**
  - Vista pública: agrega género.
  - Asistente de 4 pasos: datos personales → condiciones, medicación y notas → contactos y estudios → permisos y privacidad.
  - Panel del médico: configuración del perfil profesional (DNI, especialidad, jurisdicción, teléfono o código de invitación).
- **7.8:** jurisdicciones «para el perfil profesional médico».
- **8. Funciones del Producto:** filas 1 y 2 actualizadas; trazabilidad RF-AUT-01 a 06 y RF-PAC-01 a 11.
- **9 y 11:** usuario «Médico»; los médicos figuran en SISA/REFEPS bajo su DNI.
- **12.1:** el módulo PAC incluye formularios, estudios y permisos.
- **12.2:** nuevas filas RF-AUT-06 y RF-PAC-04 a RF-PAC-11; RF-AUT-03 y RF-PAC-01 renombrados.
- **13.1:** `authConfirmarSesion` sin matrícula; `perfilPacienteUpsert`, `emergenciaVistaPublica`, `medicoHistorialClinico` y `estudiosClinicos` con todos sus campos.
- **13.2:**
  - Reescritos: RF-AUT-03, RF-PAC-01, RF-PAC-02, RF-EME-01, RF-MED-01.
  - Nuevos: RF-AUT-06, RF-PAC-04 a RF-PAC-11.
  - Nuevas tablas 13.2-A, 13.2-B y 13.2-C.
- **13.3:** introducción con referencia a la Sección 4; ajustes en RNF-AF-02, RNF-AF-03, RNF-SEG-02 y RNF-LEG-01.

---

## 2. Cambios en el repositorio

Rama: `fix/ers-alineacion-perfil`, creada desde `feature/modulo-medico-base` (`d92e403`). Solo cambian textos y etiquetas visibles: **no se modificó lógica, API, base de datos ni validaciones**.

### `src/components/shared/visibility-tag.tsx` (nuevo)

Etiqueta que indica quién puede ver cada dato (RF-PAC-11). Variantes:

| Variante | Texto |
|---|---|
| `publico` | Perfil público |
| `publico-criticas` | Perfil público · solo críticas |
| `medicos` | Privado · solo médicos |
| `cifrado` | Cifrado · solo médicos |

### `src/app/crear-perfil/page.tsx`

- **Paso 1:**
  - Etiqueta junto a cada campo. Alias, género y grupo sanguíneo → «Perfil público»; nombre completo, DNI, fecha de nacimiento, altura y peso → «Privado · solo médicos».
  - Se quitó «Cifrado · solo médicos autorizados» del nombre completo: ese dato no se cifra.
- **Paso 2:**
  - Condiciones: «Las de severidad «Crítico» aparecerán destacadas en tu Perfil Público; el resto solo lo verán médicos verificados».
  - Medicación: «Se almacena cifrada (Ley 25.326). No aparece en tu Perfil Público».
  - Notas: «Solo visible para médicos verificados. Se almacena cifrada» (antes «médicos y paramédicos certificados»).
- **Paso 3:** contactos con la etiqueta «Perfil público» y la leyenda «Se muestran en tu Perfil Público».
- **Paso 4:**
  - «Perfil público de emergencia» lista todo lo que muestra (alias, género, grupo sanguíneo, alergias y condiciones críticas, contactos).
  - «Acceso ampliado para médicos certificados» → «Acceso ampliado para médicos verificados», sin «paramédicos», y detalla medicación, notas y estudios.

### `src/components/estudios/study-manager.tsx`

Etiqueta «Privado · solo médicos» en el encabezado de «Estudios médicos».

### `docs/`

- `AyudAPI_ERS_v4.docx`: ERS actualizada.
- `CAMBIOS_ERS_v4.md`: este documento.

### Verificación

- `npm run typecheck`, `npm run lint` y `npm run build` sin errores.
- Recorrido de los 4 pasos de `/crear-perfil` con un usuario de prueba contra el proyecto Supabase de pruebas, en escritorio y celular (375 px), sin guardar el perfil. Sin errores en consola, salvo el 403 esperable de `/api/medico/me` para un usuario que solo es paciente.

### Pendiente conocido

RF-PAC-08 exige verificar que el contenido real del archivo de un estudio coincida con su formato. Esa verificación (`src/lib/security/firma-archivo.ts` y `src/lib/estudios/validar-subida.ts`) existe en una copia local de `dev1`, pero todavía no está en GitHub.
