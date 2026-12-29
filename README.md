# VocabApp

## Autor

- Alumno: José Manuel Sendra
- Curso: 2º DAW
- Asignatura: Desarrollo Web en Entorno Cliente

## Descripción

VocabApp es una aplicación web de gestión de tarjetas de
vocabulario desarrollada con HTML, CSS y JavaScript Vanilla.

La aplicación permitirá almacenar palabras, traducciones,
categorías y niveles de dificultad de forma independiente
para cada usuario.

## Tecnologías

- HTML5
- CSS3
- JavaScript Vanilla
- Git y GitHub

## Ejecución

1. Clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Ejecutar index.html mediante Live Server.
4. Abrir la aplicación en Mozilla Firefox.

## Almacenamiento de datos

La aplicación utiliza cookies para almacenar los datos de forma
persistente en el navegador.

Se ha implementado el módulo `js/cookies.js`, que contiene tres
funciones reutilizables:

- `guardarCookie()`: crea o actualiza una cookie.
- `leerCookie()`: recupera el contenido de una cookie.
- `eliminarCookie()`: elimina una cookie existente.

Para almacenar objetos y arrays se utiliza `JSON.stringify()` y
`encodeURIComponent()`. Para recuperar los datos se emplean
`decodeURIComponent()` y `JSON.parse()`.

Las cookies tienen una duración predeterminada de 365 días.

## Funciones auxiliares

El módulo `js/utilidades.js` contiene funciones comunes que
se reutilizan en diferentes partes de la aplicación.

- `esperar(ms)`: permite realizar esperas asíncronas mediante
  promesas y temporizadores sin bloquear la interfaz.
- `formatearFechaHora(fecha)`: devuelve la fecha y hora con
  el formato DD/MM/AAAA a las HH:MM:SS.

Para garantizar que los días, meses, horas, minutos y segundos
tengan dos cifras se utiliza la función auxiliar `dosCifras()`.

## Navegación entre pantallas

La aplicación utiliza una única página HTML, en la que cada
pantalla se representa mediante una sección independiente.

La función `mostrarPantalla()` permite cambiar la sección
visible mediante la manipulación del DOM y el atributo `hidden`,
sin necesidad de recargar la página.

Antes de realizar el cambio se comprueba que la pantalla
solicitada existe y pertenece a las secciones de la aplicación.

## Pantalla de bienvenida

Al abrir la aplicación se muestra una pantalla de bienvenida
durante cinco segundos.

El usuario puede acceder de dos formas:

- Automáticamente, cuando transcurren cinco segundos.
- Pulsando la combinación de teclas Ctrl + F10.

La transición se realiza mediante la manipulación del DOM,
sin necesidad de recargar la página.

Para evitar que la transición se produzca más de una vez,
se cancela el temporizador mediante clearTimeout() y se
elimina el manejador del evento de teclado mediante
removeEventListener().

La lógica se encuentra en el módulo `js/bienvenida.js`.

## Formulario de acceso

La pantalla de acceso dispone de un formulario para introducir
el nombre de usuario.

Al acceder a esta pantalla, el campo de texto recibe
automáticamente el foco mediante el método focus().

La validación nativa del navegador se ha desactivado mediante
el atributo `novalidate` para gestionar las comprobaciones y
los mensajes de error directamente desde JavaScript.

El formulario incorpora una etiqueta asociada al campo,
un mensaje de ayuda y un espacio destinado a mostrar
los errores de validación.

La validación del nombre de usuario se realiza mediante una
expresión regular al perder el foco del campo o pulsar Enter.

El nombre de usuario debe cumplir las siguientes condiciones:

- Tener entre 5 y 15 caracteres.
- Comenzar por una letra.
- Contener al menos un número.
- Admitir únicamente letras sin acentos, números, puntos
  y guiones bajos.

Cuando el formato es incorrecto, se muestra un mensaje de
error junto al campo y se selecciona el texto introducido
para facilitar su corrección.

El mensaje de error desaparece cuando el contenido es válido.

## Identificación de usuarios

Una vez validado el nombre de usuario, la aplicación accede a
la pantalla de inicio y muestra un saludo personalizado.

Para identificar a cada usuario se utiliza un objeto con dos
propiedades:

- `nombre`: conserva el nombre introducido por el usuario.
- `id`: almacena el nombre convertido a minúsculas mediante
  el método `toLowerCase()`.

De esta forma, nombres como `Ana.G7`, `ANA.G7` y `ana.g7`
corresponden al mismo identificador.

El acceso se realiza tanto al pulsar Enter como al perder
el foco del campo, siempre que el nombre sea válido.

## Pantalla de inicio

Una vez validado el nombre de usuario, la aplicación muestra
un saludo personalizado y la información correspondiente
a su última visita.

Si el usuario accede por primera vez, se muestra el mensaje
"Es tu primera visita".

En los siguientes accesos se recupera la fecha y hora de
la visita anterior con el formato DD/MM/AAAA a las HH:MM:SS.

### Almacenamiento de visitas

Cada usuario dispone de una cookie independiente cuyo nombre
se genera mediante el prefijo `vocabapp_visita_` seguido
del identificador normalizado del usuario.

La fecha se almacena como un valor numérico en milisegundos
mediante `Date.now()`.

Al acceder, primero se recupera la visita anterior y después
se almacena la fecha actual para el siguiente acceso.

La gestión de las visitas se encuentra en el módulo
`js/inicio.js`.

## Navegación a Tarjetas

Desde la pantalla de inicio se puede acceder a la gestión
de tarjetas mediante el botón Tarjetas.

Cada vez que se accede a esta pantalla, el formulario
recupera sus valores iniciales mediante el método `reset()`.

El formulario dispone de los siguientes campos:

- Palabra.
- Traducción.
- Categoría.
- Dificultad.

El botón Atrás permite regresar a la pantalla de inicio
sin modificar la información de la última visita.

La navegación y los eventos de esta pantalla se gestionan
desde el módulo `js/tarjetas.js`.

## Validación de tarjetas

### Palabra y traducción

Se ha implementado una función común para comprobar que los
campos de palabra y traducción contienen al menos un carácter
distinto de un espacio en blanco.

Para ello se utiliza el método `trim()`, que permite eliminar
los espacios exteriores sin modificar los espacios interiores
de las expresiones.

### Categoría

Se ha definido una lista de categorías permitidas:

- Sustantivo.
- Verbo.
- Adjetivo.
- Expresión.

La función `validarCategoria()` utiliza el método `includes()`
para comprobar que el valor recibido pertenece a dicha lista.

### Dificultad

El campo dificultad admite únicamente un dígito comprendido
entre el 1 y el 5.

La validación se realiza mediante una expresión regular y
los siguientes eventos:

- `beforeinput`: impide la introducción de caracteres no válidos.
- `paste`: comprueba el contenido antes de permitir su pegado.
- `input`: realiza una comprobación adicional del valor introducido.

El campo permite eliminar su contenido para introducir
un nuevo nivel de dificultad.

### Activación dinámica del botón Guardar

El estado del botón Guardar depende de la validez de los
cuatro campos del formulario.

La función `formularioValido()` agrupa las comprobaciones
de palabra, traducción, categoría y dificultad.

Mediante los eventos `input` y `change` se actualiza
automáticamente el estado del botón cada vez que se
modifica alguno de los campos.

El botón permanece deshabilitado mientras exista algún
campo vacío o incorrecto.

## Almacenamiento de tarjetas

Las tarjetas de vocabulario se almacenan mediante cookies independientes
para cada usuario.

El nombre de cada cookie se genera utilizando el prefijo
`vocabapp_tarjetas_` seguido del identificador del usuario en minúsculas.

Cada usuario dispone de un array de objetos con las siguientes
propiedades.

| Propiedad | Tipo | Descripción |
| --- | --- | --- |
| palabra | String | Palabra original. |
| traduccion | String | Traducción de la palabra. |
| categoria | String | Categoría gramatical. |
| dificultad | Number | Número entero comprendido entre 1 y 5. |

Para almacenar los datos se utiliza `JSON.stringify()` junto con
`encodeURIComponent()`. Para recuperarlos se realiza el proceso inverso
mediante `decodeURIComponent()` y `JSON.parse()`.

También se valida la estructura de los datos recuperados para detectar
posibles errores en el contenido de las cookies.

### Capacidad de almacenamiento

Las cookies disponen de una capacidad aproximada de 4 KB.

Se ha establecido un límite preventivo de 3800 bytes para el nombre
y el valor codificado de la cookie de tarjetas de cada usuario.

Una tarjeta con una palabra como "house", su traducción "casa",
la categoría "Sustantivo" y una dificultad de 2 ocupa aproximadamente
128 bytes incluyendo los separadores del array.

Con tarjetas de tamaño similar se pueden almacenar aproximadamente
29 tarjetas por usuario.

La capacidad real depende de la longitud de los textos y de los
caracteres utilizados.

Antes de guardar se calcula el tamaño del contenido codificado.
Si supera el límite establecido, se cancela la escritura para
conservar los datos anteriores.

## Pruebas funcionales

### Pantalla de bienvenida y acceso

| Prueba | Resultado esperado |
| --- | --- |
| Abrir la aplicación | Mostrar la bienvenida |
| Esperar cinco segundos | Mostrar la pantalla de acceso |
| Pulsar Ctrl + F10 | Acceder inmediatamente |
| Pulsar Ctrl + F10 varias veces | Realizar una única transición |
| Introducir `ana1` | Mostrar error por longitud |
| Introducir `7abcd` | Mostrar error por carácter inicial |
| Introducir `anagarcia` | Mostrar error por ausencia de dígitos |
| Introducir `andrés_1` | Mostrar error por carácter no permitido |
| Introducir `ana.garcia7` | Acceder a la pantalla de inicio |
| Pulsar Enter | Validar el nombre de usuario |
| Perder el foco | Validar el nombre de usuario |
| Corregir un usuario incorrecto | Eliminar el mensaje de error |
| Acceder con `Ana.G7` y `ana.g7` | Obtener el mismo identificador |

### Pantalla de inicio

| Prueba | Resultado esperado |
| --- | --- |
| Primer acceso | Mostrar el mensaje de primera visita |
| Segundo acceso | Mostrar la fecha de la visita anterior |
| Cambiar mayúsculas del usuario | Recuperar la misma visita |
| Acceder con otro usuario | Mantener visitas independientes |
| Fecha con valores inferiores a diez | Añadir ceros a la izquierda |

### Navegación a Tarjetas

| Prueba | Resultado esperado |
| --- | --- |
| Pulsar Tarjetas | Mostrar la pantalla de tarjetas |
| Acceder al formulario | Mostrar los campos vacíos |
| Pulsar Atrás | Regresar a Inicio |
| Volver a entrar | Restablecer los campos del formulario |
| Navegar varias veces | Conservar la fecha de la última visita |

## Estado del desarrollo

- [x] Preparación del entorno de desarrollo.
- [x] Funciones de gestión de cookies.
- [x] Funciones auxiliares de programación asíncrona y fechas.
- [x] Navegación entre pantallas mediante el DOM.
- [x] Pantalla de bienvenida.
- [x] Transición automática tras cinco segundos.
- [x] Acceso mediante Ctrl + F10.
- [x] Cancelación del temporizador y transición única.
- [x] Formulario de acceso.
- [x] Validación del nombre de usuario mediante expresión regular.
- [x] Validación al perder el foco y pulsar Enter.
- [x] Gestión de errores y selección del texto incorrecto.
- [x] Normalización e identificación de usuarios.
- [x] Acceso a la pantalla de inicio.
- [x] Saludo personalizado.
- [x] Gestión de la última visita.
- [x] Persistencia independiente de visitas por usuario.
- [x] Formato de fecha y hora con ceros a la izquierda.
- [x] Navegación a la pantalla de tarjetas.
- [x] Estructura del formulario de tarjetas.
- [x] Reinicio del formulario al acceder.
- [x] Navegación de regreso a Inicio.
- [x] Función de validación de palabra y traducción.
- [x] Función de validación de categoría.
- [x] Implementación de la restricción de dificultad del 1 al 5.
- [x] Implementación de la validación dinámica del formulario.
- [x] Activación y desactivación automática del botón Guardar.
- [ ] Almacenamiento de tarjetas por usuario.
- [ ] Listado y contador de tarjetas.
- [ ] Guardado asíncrono de tarjetas.
- [ ] Gestión de tarjetas de vocabulario.
- [ ] Parte opcional 1.
- [ ] Parte opcional 2.
- [ ] Validación final.

## Repositorio

https://github.com/jossenrip/JavaScript_Vanilla
