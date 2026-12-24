En una guirnalda vieja, cuando se quemaba una lamparita se apagaban todas y había que probarlas una por una. En tu casa se quema la del baño y la cocina sigue con luz. La diferencia está en **cómo están conectadas**. En esta unidad vas a leer, calcular y armar circuitos.

## Un camino que se cierra

Un circuito es una vuelta completa: la corriente sale de la fuente, hace su trabajo y vuelve.

:::demo Mover el interruptor | Volver a moverlo
![Una pila, un interruptor y una lámpara. Con el interruptor abierto, la lámpara está apagada. Con el interruptor cerrado, encendida](imagenes/llave.svg)
:::

Compará los dos dibujos. ¿Qué cambió en el camino? Pensalo bien: es una de las preguntas de la Ficha 25.

Toda conexión tiene cuatro tipos de partes. En una **linterna** son:

- **Fuente**: las pilas.
- **Conductores**: las chapitas y cables de adentro.
- **Receptor**: el LED, que da luz.
- **Control**: el botón.

:::tocar ¿Cuáles serían esas partes en un ventilador portátil a batería?
**Fuente**: la batería. **Conductores**: los cables. **Receptor**: el motor. **Control**: el botón de encendido.
:::

## Por qué usamos símbolos

Un esquema es como un plano. No importa cómo se ve la pieza, sino **qué es y con qué se une**. Los símbolos son iguales en todo el mundo, así que podés leer el esquema de un aparato japonés sin saber japonés.

Para reconocerlos, buscá pistas en el dibujo:

- Lo que **emite luz** tiene flechitas que **salen**.
- Lo que **detecta luz** tiene flechitas que **entran**.
- Lo que **gira** suele tener una letra.
- Lo que **abre y cierra** muestra un corte en la línea.

:::nota Consejos para dibujar
- Líneas rectas y esquinas en ángulo recto.
- Un punto donde se unen dos cables.
- Empezá por la pila y seguí el camino hasta volver a ella.
:::

## En serie: uno detrás del otro

![Circuito en serie con una pila y tres lámparas](imagenes/serie.svg)

Hay **un solo camino**. La corriente pasa por todos, uno atrás del otro.

- La **corriente** es la misma en todos.
- La **tensión** se reparte.
- Las **resistencias** se suman.
- Si el camino se corta en un punto, se corta para todos.

:::marco Ejemplo
Una resistencia de 220 Ω en serie con otra de 330 Ω:

R = 220 + 330 = **550 Ω**
:::

## En paralelo: cada uno en su rama

![Circuito en paralelo con una pila y tres lámparas](imagenes/paralelo.svg)

Hay **varios caminos**. Cada lámpara tiene el suyo.

- La **tensión** es la misma en todas las ramas.
- La **corriente** se reparte.
- La resistencia total **baja**, porque hay más lugar por donde pasar.
- Si una rama se corta, las otras siguen.

:::marco Ejemplo
Una resistencia de 60 Ω en paralelo con otra de 30 Ω:

1. 1/R = 1/60 + 1/30
2. 1/R = 1/60 + 2/60 = 3/60
3. R = 60 ÷ 3 = **20 Ω**

Fijate que da **menos** que la más chica de las dos.
:::

:::tocar ¿Cómo puede bajar la resistencia si agregué una resistencia más?
Porque agregaste **otro camino**. Es como abrir una segunda caja en el súper: cada caja tarda lo mismo, pero la fila avanza más rápido.
:::

## Circuitos mixtos

Muchos aparatos combinan las dos formas.

![Una lámpara L1 en serie con un grupo de dos lámparas, L2 y L3, que están en paralelo entre sí](imagenes/mixto.svg)

Se resuelven **de adentro hacia afuera**: primero el grupo en paralelo, como si fuera una sola resistencia, y después se suma lo que está en serie.

:::tocar Si se quema L2, ¿qué pasa con L1 y L3?
**Siguen prendidas**: la corriente todavía puede dar la vuelta por L3. Van a brillar distinto, porque cambió la resistencia total.
:::
:::tocar ¿Y si se quema L1?
Se apagan **todas**. L1 está en el único camino que comparten.
:::

## Leer una resistencia

Son tan chicas que el número no entra. Por eso llevan **bandas de colores**.

:::demo Leer los colores | Volver a mirar
![Resistencia con bandas verde, azul, roja y dorada. Al tocar el botón se lee 5, 6, dos ceros: 5600 ohmios](imagenes/bandas.svg)
:::

1. Poné la banda **dorada a la derecha**.
2. Las dos primeras bandas son **cifras**.
3. La tercera dice **cuántos ceros** agregar.
4. La dorada es la **tolerancia**: el valor real puede variar un 5 %.

:::tocar Naranja, naranja, marrón y dorado. ¿Cuánto vale?
3, 3 y un cero: **330 Ω**, con 5 % de tolerancia.
:::

## El LED tiene un lado correcto

Una lamparita común funciona de los dos lados. El **LED**, no: la corriente solo lo atraviesa en un sentido.

:::demo Dar vuelta el LED | Ponerlo al revés
![Un LED con la pata larga en el menos no prende. Al tocar el botón, con la pata larga en el más, prende](imagenes/polaridad.svg)
:::

- Pata **larga** (ánodo): va al **+**.
- Pata **corta** (cátodo): va al **−**.
- Y siempre lleva una **resistencia** que limite la corriente.

## Otros componentes

- **Pulsador**: conduce solo mientras lo apretás, como un timbre.
- **Potenciómetro**: una resistencia que cambiás al girar una perilla, como un volumen.
- **LDR**: una resistencia que cambia según la luz que recibe.

## Practicar en Tinkercad

**Tinkercad Circuits** es un simulador gratuito. Necesita internet.

1. Arrastrá los componentes desde la derecha.
2. Hacé clic en una pata y llevá el cable hasta la otra.
3. Usá **rojo** para el + y **negro** para el −.
4. Tocá **Iniciar simulación**.

Si algo está mal, el simulador te muestra un aviso sobre la pieza. Mejor que explote ahí y no en la mesa del taller.

## Para repasar

- Un circuito es un **camino cerrado**.
- Partes: fuente, conductores, receptor y control.
- **Serie**: un camino, la misma corriente, las resistencias se suman.
- **Paralelo**: varios caminos, la misma tensión, la resistencia total baja.
- Dos cifras, ceros y tolerancia: así se lee una resistencia.
- El LED tiene polaridad y **siempre** lleva resistencia.

*Fuentes: cuadernillo anual y planificación de la materia (2027). SparkFun, «Resistors: decoding resistor markings», para el código de colores. Los ejemplos son inventados.*
