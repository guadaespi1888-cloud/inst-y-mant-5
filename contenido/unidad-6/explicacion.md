El enchufe de tu casa tiene 220 V. Tu celular funciona con unos 5 V. En el medio hay un cargador que hace ese cambio para que no se queme todo. En esta unidad vas a entender esos números, a calcular con ellos y a medirlos con seguridad.

## Tres magnitudes que van juntas

La electricidad son **electrones en movimiento**. No se ven, así que los comparamos con agua en una cañería.

:::demo Subir el nivel del tanque | Bajarlo
![Un tanque con poca agua mueve despacio una rueda. Al tocar el botón, el tanque se llena y la rueda gira rápido](imagenes/agua.svg)
:::

- **Tensión (V)**: la presión que empuja. Se mide en **voltios**.
- **Corriente (I)**: cuánta agua pasa. Se mide en **amperios**.
- **Resistencia (R)**: lo angosto del caño. Se mide en **ohmios**.

Las comparaciones ayudan, pero tienen un límite: si cortás un caño, el agua se derrama. Si cortás un cable, los electrones **no salen**: la corriente se detiene.

:::tocar Una pila guardada en un cajón, ¿tiene tensión? ¿Tiene corriente?
Tiene **tensión**: está lista para empujar. No tiene **corriente**, porque no hay un camino cerrado por donde circular.
:::

## Materiales que dejan pasar y materiales que frenan

- **Conductores**: los electrones se mueven con facilidad. Por ejemplo, la **plata** y el **hierro**.
- **Aislantes**: casi no los dejan pasar. Por ejemplo, la **cerámica** y la **silicona**.

:::dato ¿Y el cuerpo humano?
Conduce, y mojado conduce mucho más. Por eso la electricidad y el agua nunca van juntas.
:::

## La ley de Ohm

Une las tres magnitudes en una sola cuenta: **V = I × R**.

![Triángulo con la V arriba, y la I y la R abajo](imagenes/triangulo.svg)

Tapá la letra que buscás. Si las otras dos quedan **una al lado de la otra**, se multiplican. Si queda **una arriba de la otra**, se dividen.

:::marco Un ejemplo paso a paso
Una resistencia de **100 Ω** está conectada a **12 V**. ¿Qué corriente circula?

1. **Fórmula**: I = V ÷ R
2. **Cálculo**: 12 ÷ 100 = 0,12
3. **Unidad**: **0,12 A**, que son 120 mA
:::

:::tocar Ahora vos: ¿qué corriente circula por una resistencia de 60 Ω conectada a 6 V?
I = V ÷ R = 6 ÷ 60 = **0,1 A**, o sea 100 mA.
:::

Cuidado con las unidades: **1 A son 1000 mA**. Si el dato viene en miliamperios, pasalo a amperios antes de calcular.

## Potencia

La **potencia (P)** dice cuánta energía usa un aparato por segundo. Se mide en **vatios (W)**: P = V × I.

:::tocar Una pava eléctrica usa 10 A a 220 V. ¿Qué potencia tiene?
P = V × I = 220 × 10 = **2200 W**. Muchísimo más que una lámpara LED, que usa unos 10 W.
:::

En las etiquetas de los cargadores buscá la palabra **Output** o **Salida**. Ahí dice qué tensión y qué corriente entrega.

:::dato Cargadores: qué mirar
La **tensión** tiene que ser la que pide el aparato. La **corriente** del cargador puede ser igual o mayor: el aparato toma solo la que necesita.
:::

## Continua y alterna

:::demo Pasar a alterna | Volver a continua
![Electrones que avanzan siempre para el mismo lado. Al tocar el botón, van y vienen](imagenes/sentido.svg)
:::

- **Corriente continua (CC)**: siempre en el mismo sentido. Es la de las pilas y la de los chips.
- **Corriente alterna (CA)**: va y viene. En Argentina hace ese ida y vuelta completo **50 veces por segundo**: eso significa 50 Hz.

Si dibujás la tensión a lo largo del tiempo, la continua **no cambia** y la alterna **sube y baja**.

:::tocar ¿Por qué el enchufe usa alterna si los aparatos electrónicos usan continua?
Porque la alterna es fácil de **subir y bajar de tensión** con transformadores, y así viaja lejos perdiendo poca energía. Después, cada aparato la adapta.
:::

## Seguridad eléctrica

:::nota Esto va en serio
**220 V pueden matar.** No se abre un equipo enchufado, no se toca nada con las manos mojadas y no se «prueba a ver qué pasa». Si alguien recibe una descarga, **no lo toques**: primero cortá la luz desde el tablero.
:::

:::demo Ver qué hace el disyuntor | Volver al principio
![Una persona toca un cable y parte de la corriente se escapa. Al tocar el botón, el disyuntor corta](imagenes/tablero.svg)
:::

- El **disyuntor diferencial** protege a las **personas**. Compara la corriente que sale con la que vuelve. Si falta un poquito (unos 30 mA en las casas), corta.
- La **termomagnética** protege a los **cables**. Corta si hay un cortocircuito o demasiada carga.
- La **puesta a tierra** es un camino seguro para la corriente que se escapa.

El disyuntor tiene un botón que dice **TEST**. Se recomienda probarlo una vez por mes: al apretarlo, tiene que cortar.

## El multímetro

Es el instrumento que mide todo esto. Antes de apoyar las puntas, siempre el mismo orden:

1. ¿**Qué** voy a medir? Elijo la zona de la perilla.
2. ¿**Cuánto** espero? Elijo una escala **mayor**.
3. ¿Las **puntas** están bien? Negra en COM, roja en VΩ.
4. Mido, anoto el valor **y la unidad**.

:::tocar Voy a medir una batería de 12 V. Tengo escalas de 2, 20 y 200 V. ¿Cuál elijo?
**20 V**: es la más chica que alcanza. Con la de 2 V no entra, y con la de 200 V perdés precisión.
:::
:::tocar Medí una pila y dio −1,5 V. ¿Está rota?
**No.** El signo menos avisa que las puntas están al revés.
:::

La resistencia y la continuidad se miden **sin energía** en el circuito. Con energía, la medida sale mal y podés dañar el instrumento.

:::dato La fuente de la PC
Las mediciones en la fuente las hace **solo el docente**, o se usa una fuente de prueba. Nunca con la fuente abierta.
:::

## Para repasar

- **V** empuja, **I** circula, **R** frena.
- **V = I × R** y **P = V × I**. Fórmula, cálculo y unidad.
- 1 A = 1000 mA.
- Continua: siempre igual. Alterna: va y viene, 50 Hz.
- El **disyuntor** cuida personas. La **termomagnética** cuida cables.
- Multímetro: qué, cuánto, puntas y recién ahí medir.

*Fuentes: cuadernillo anual y planificación de la materia (2027). Facultad de Ingeniería de la UNMdP, «Electroconciencia: protecciones eléctricas domiciliarias», para el disyuntor y la termomagnética. Argentina.gob.ar, para la tensión de la red. Los ejemplos numéricos son inventados.*
