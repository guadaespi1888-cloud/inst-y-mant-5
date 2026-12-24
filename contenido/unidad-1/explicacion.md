¿A quién llaman en tu casa cuando el wifi no anda o el celular se tilda? Capaz que ya sos vos. En esta unidad vas a ver cómo trabaja alguien que hace eso de manera profesional: con método, con seguridad y dejando todo por escrito.

## Una materia con nombre largo

«Instalación y Mantenimiento de Equipos Monousuarios» parece complicado, pero cada palabra dice algo concreto.

- **Instalación**: dejar algo funcionando. Por ejemplo, conectar una impresora nueva y configurarla para que imprima.
- **Mantenimiento**: cuidar un equipo para que dure y arreglarlo cuando falla.
- **Equipos**: las computadoras y todo lo que se les conecta.
- **Monousuarios**: los que usa una sola persona por vez.

## Una persona o muchas a la vez

La diferencia está en **cuántas personas atiende al mismo tiempo**, no en cuántas personas lo usan en el día.

Una tablet que comparten tres hermanos sigue siendo **monousuario**: la usa uno por vez. En cambio, la computadora que hace funcionar un juego en línea atiende a miles de jugadores en el mismo momento. Es un sistema **multiusuario**.

:::demo Ver un sistema multiusuario | Volver al monousuario
![Una persona frente a una computadora. Al tocar el botón, un servidor conectado con muchas personas](imagenes/monomulti.svg)
:::

:::tocar ¿Y la consola de videojuegos de tu casa?
Es **monousuario**, aunque jueguen dos con dos joysticks: es un solo equipo, en un solo lugar. El **servidor** que une a jugadores de distintas casas es multiusuario.
:::

## Qué hace un técnico

No solo repara. Muchas veces el mejor trabajo es el que evita la falla.

- **Diagnostica**: busca la causa antes de tocar nada.
- **Repara o reemplaza**: arregla la pieza o pone otra.
- **Instala y configura**: deja listos los equipos y los programas.
- **Mantiene**: limpia, revisa y actualiza.
- **Asesora**: ayuda a elegir qué comprar o qué conviene arreglar.
- **Documenta**: anota lo que hizo.

Hay trabajo en muchos lugares: un local propio, la mesa de ayuda de una empresa, una escuela, un hospital, un comercio o una empresa de internet.

## Cómo se atiende a un cliente

Entre que alguien trae su equipo y se lo lleva andando hay siete pasos.

![Siete pasos: recepción, diagnóstico, presupuesto, reparación, prueba, entrega y registro](imagenes/ciclo.svg)

Mirá un caso **inventado**. Marta lleva su impresora porque las hojas salen con rayas.

1. **Recepción**: el técnico anota los datos, el problema y qué deja Marta.
2. **Diagnóstico**: prueba la impresora y encuentra los cabezales sucios.
3. **Presupuesto**: le dice a Marta cuánto cuesta y cuánto tarda.
4. **Reparación**: cuando ella acepta, limpia los cabezales.
5. **Prueba**: imprime varias hojas y ya no salen rayas.
6. **Entrega**: le muestra que funciona y le explica cómo evitarlo.
7. **Registro**: anota qué hizo, por si la impresora vuelve.

:::nota El paso que no se saltea
Primero el presupuesto y después la reparación. El cliente decide si acepta, y todo queda escrito en la orden de servicio.
:::

## Saber de tecnología no alcanza

Un buen técnico combina dos tipos de habilidades:

- **Técnicas**: conocer los equipos, usar herramientas, trabajar seguro y diagnosticar con método.
- **Personales**: escuchar, explicar con palabras simples, ser honesto, cuidar la privacidad y ser ordenado.

También hay decisiones difíciles. Imaginá este caso **inventado**: revisás una PC que «no anda» y el problema era un cable flojo. Lo ajustaste en un minuto. ¿Cobrás una reparación completa?

:::tocar Una forma de pensarlo
Es justo cobrar el tiempo de revisión, si lo avisaste antes. No es honesto decir que cambiaste una pieza. Una pregunta que ayuda: **¿podrías contarle al cliente exactamente lo que hiciste?** Si la respuesta es no, algo está mal.
:::

:::tocar ¿Y si piden instalar un programa sin licencia?
Los programas son obras protegidas por la ley de propiedad intelectual, igual que un libro o una canción. Podés explicarlo y ofrecer otra salida: hay programas **libres o gratuitos** para casi todo.
:::

## Seguridad primero

En el taller vas a abrir equipos y a medir electricidad. La primera regla es siempre la misma: **si está enchufado, no se abre**. Los 220 V de la red pueden ser mortales.

:::demo Desenchufar la computadora | Volver a enchufarla
![Una computadora enchufada con un rayo de peligro. Al tocar el botón, queda desenchufada](imagenes/enchufe.svg)
:::

Hay partes que no se abren **nunca**, ni siquiera desenchufadas: la **fuente de alimentación** y el **monitor**. Guardan carga eléctrica adentro.

Estas normas también son del taller y las vas a usar durante el año:

- **No fuerces** las piezas ni las cintas flex. Si algo no sale, buscá la traba o el tornillo que falta.
- En **Arduino y circuitos** se trabaja solo con 5 V o 9 V, nunca con la red de la casa.
- Los **LED** llevan siempre una resistencia y van conectados del lado correcto.
- Las mediciones sobre la **fuente de una PC** las hace solo el docente, o se usan fuentes de prueba.

:::dato Si hay un accidente eléctrico
No toques a la persona si sigue en contacto con la electricidad. Cortá la luz desde el tablero y avisá enseguida a un adulto.
:::

En la ficha 3 vas a pensar vos por qué es importante cada regla.

## La chispa que no se ve

¿Alguna vez te dio «corriente» al tocar una puerta? Eso es **electricidad estática**: carga que juntó tu cuerpo al caminar o al rozar la ropa.

Una persona recién siente la descarga cuando pasa, más o menos, los **3.000 voltios**. Muchos chips se pueden dañar con bastante menos. Por eso podés arruinar una placa **sin sentir nada**.

:::demo Ponerse la pulsera | Sacarse la pulsera
![Una mano que se acerca a una placa y suelta una chispa. Al tocar el botón, la mano tiene una pulsera conectada a tierra](imagenes/estatica.svg)
:::

Hay dos formas de evitarlo: usar la **pulsera antiestática** o tocar una parte metálica sin pintura del gabinete antes de agarrar una placa.

:::tocar Si 3.000 voltios no me lastiman, ¿por qué 220 sí?
Porque la descarga estática dura un instante y tiene muy poca energía. El enchufe, en cambio, **sigue entregando corriente** todo el tiempo que lo tocás. No importa solo cuántos voltios son: importa cuánta corriente pasa y durante cuánto tiempo.
:::

## La caja de herramientas

Cada herramienta tiene un trabajo. Usar la equivocada puede arruinar un tornillo, una placa o tu mano.

![Cinco herramientas: destornillador, pulsera antiestática, pincel, crimpeadora y multímetro](imagenes/herramientas.svg)

Pensá en familias:

- **Para abrir**: destornilladores Phillips y de precisión.
- **Para limpiar**: pincel, aire comprimido y alcohol isopropílico.
- **Para proteger**: pulsera antiestática y pasta térmica.
- **Para medir**: multímetro.
- **Para conectar**: crimpeadora.
- **Para ordenar**: precintos y recipientes con etiqueta.

:::tocar Limpiaste la memoria y los contactos siguen opacos. ¿Qué usás?
**Alcohol isopropílico** y un paño sin pelusa. Se evapora rápido y casi no deja restos. No uses agua ni un limpiador de cocina.
:::

## Qué pasa al tocar una tecla

Tocás la A y aparece una A en la pantalla. Parece instantáneo, pero la computadora hizo un recorrido.

:::demo Tocar la tecla A | Empezar de nuevo
![Una tecla, la CPU con la RAM, el almacenamiento y una pantalla. Al tocar el botón se conectan y la letra A aparece en la pantalla](imagenes/tecla.svg)
:::

1. **Entrada**: el teclado avisa qué tecla tocaste.
2. **Proceso**: la **CPU** sigue las instrucciones del programa y usa la **RAM** como mesa de trabajo.
3. **Salida**: la pantalla muestra la letra.
4. **Almacenamiento**: si guardás el archivo, la letra queda en el disco aunque apagues el equipo.

Este esquema se llama **arquitectura de Von Neumann**. Lo siguen casi todas las computadoras, desde un celular hasta un servidor.

:::nota RAM y disco no son lo mismo
La **RAM** es como la mesa donde trabajás: tenés todo a mano, pero se vacía al apagar. El **disco** es como el armario: guarda las cosas aunque no haya luz.
:::

Para saber si un dispositivo es de entrada o de salida, preguntate **hacia dónde van los datos**. ¿Entran a la computadora o salen hacia la persona?

:::tocar Practicá con un joystick, un proyector y una tarjeta de memoria
El **joystick** es de entrada: le avisa al juego qué hacés. El **proyector** es de salida: muestra la imagen. La **tarjeta de memoria** es de almacenamiento: guarda archivos.
:::

:::tocar ¿Puede hacer las dos cosas?
Sí. Un **joystick que vibra** manda tus movimientos (entrada) y también te hace sentir un golpe del juego (salida).
:::

## Hardware y software

- **Hardware** es lo que se puede tocar: un ventilador, un cable, una placa de sonido.
- **Software** son los programas y las instrucciones: un juego, una planilla de cálculo, el sistema del celular.

Uno sin el otro no sirve. Una consola sin juegos es una caja, y un juego sin consola no se puede jugar.

:::tocar La impresora no imprime. ¿Es hardware o software?
Puede ser cualquiera de los dos. Si no tiene papel o el cable está suelto, es **hardware**. Si falta instalar el programa que la maneja, es **software**. Por eso primero se diagnostica.
:::

## El registro técnico

Si mañana otra persona abre el mismo equipo, ¿cómo sabe qué se hizo? Lo lee en el **registro técnico**.

El primero que vas a hacer es un **relevamiento**: mirar y anotar cómo está un equipo **sin repararlo**. Tiene cinco partes: datos de la intervención, identificación, estado inicial, características y recomendaciones.

Para averiguar las características en Windows, escribí `msinfo32` en el buscador y tocá Enter. Se abre una ventana como esta:

![Ventana de información del sistema con el sistema operativo, el procesador, la memoria y el fabricante. Los datos son inventados](imagenes/msinfo.svg)

Un buen registro es **concreto**. Compará estas dos notas inventadas:

- ✗ «Anda más o menos.»
- ✓ «Enciende. Tarda 3 minutos en iniciar. Falta la tecla F5.»

:::tocar ¿Cómo mejorarías «revisar el ruido»?
Decí **qué** ruido, **cuándo** aparece y **qué** habría que hacer. Por ejemplo: «El ventilador hace ruido al encender. Limpiarlo y volver a escuchar».
:::

## Para repasar

- Un equipo **monousuario** atiende a una persona por vez. Uno **multiusuario**, a muchas al mismo tiempo.
- El técnico diagnostica, repara, instala, mantiene, asesora y **documenta**.
- Primero el presupuesto aprobado, después la reparación.
- Si está enchufado, no se abre. La fuente y el monitor, nunca.
- La electricidad estática puede dañar un chip sin que la sientas.
- Toda computadora recibe datos, los procesa, muestra resultados y puede guardarlos.
- El hardware se toca. El software son los programas.
- Lo que no se registra, el próximo técnico no lo sabe.

*Fuentes: cuadernillo anual y planificación de la materia (2027). DigiKey, «What is ESD and how to prevent it», para los valores de la descarga electrostática. Microsoft, «Description of Microsoft System Information (Msinfo32.exe) Tool». Ley 11.723 de Propiedad Intelectual, modificada por la Ley 25.036, sobre los programas de computación. Los casos y los datos de equipos son inventados.*
