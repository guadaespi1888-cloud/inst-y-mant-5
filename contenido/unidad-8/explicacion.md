Pensá en tu casa o en tu barrio: la luz del palier que se prende sola, la heladera que arranca cuando sube la temperatura, la alarma. Nadie aprieta un botón. Hay un **sensor** que mide, un **programa** que decide y algo que **actúa**. Vas a construir uno.

## Una computadora del tamaño de tu mano

Una PC hace mil cosas a la vez. Un **microcontrolador** hace una sola, siempre la misma, sin pantalla ni teclado. Hay uno en el control remoto, en el lavarropas y en los juguetes.

**Arduino** es una placa con un microcontrolador lista para aprender. Tiene:

- **Microcontrolador**: el chip que ejecuta tu programa.
- **Pines digitales**: conocen dos valores, prendido o apagado.
- **Pines analógicos**: leen valores intermedios, como los de un sensor.
- **Pines de energía**: **5V** para alimentar y **GND** para cerrar el circuito.
- **USB**: para cargar el programa y darle energía.
- **Conector de alimentación**: para que funcione lejos de la compu.

:::nota Antes de conectar
- Armá el circuito con la placa **desconectada**.
- Trabajamos solo con **5 V o 9 V**. Nunca con la red de 220 V.
- Cada LED con su **resistencia**.
- Nunca unas **5V** con **GND** directamente: es un cortocircuito.
:::

## Las dos partes de todo programa

- `setup()` se ejecuta **una vez**, al encender. Es como preparar la mesa.
- `loop()` se repite **para siempre**. Es la rutina.

Cada instrucción termina con **punto y coma**. Lo que va después de `//` es un comentario: Arduino lo ignora, pero a vos te sirve para acordarte.

:::demo Mandar HIGH | Mandar LOW
![Arduino con el pin 13 en LOW y el LED apagado. Al tocar el botón, HIGH y el LED encendido](imagenes/blink.svg)
:::

- `pinMode(pin, OUTPUT)` avisa que por ese pin **sale** algo.
- `digitalWrite(pin, HIGH)` lo prende. Con `LOW`, lo apaga.
- `delay(1000)` espera mil **milisegundos**, o sea un segundo.

## Dos luces que se turnan

Este ejemplo hace lo mismo que las luces de un paso a nivel: cuando una se prende, la otra se apaga.

```
void setup() {
  pinMode(7, OUTPUT); // luz izquierda
  pinMode(6, OUTPUT); // luz derecha
}

void loop() {
  digitalWrite(7, HIGH);
  digitalWrite(6, LOW);
  delay(500);
  digitalWrite(7, LOW);
  digitalWrite(6, HIGH);
  delay(500);
}
```

:::tocar ¿Cuánto tarda en repetirse la secuencia completa?
500 + 500 = 1000 milisegundos: **un segundo**.
:::
:::tocar Si borro el último delay, ¿qué veo?
La luz derecha casi no se nota: apenas se prende, el `loop` vuelve a empezar y la apaga.
:::

## Entradas: el programa escucha

Un botón es una entrada **digital**: está apretado o no. Se lee con `digitalRead`.

Cuando nadie lo aprieta, el pin queda en el aire y puede leer cualquier cosa. La resistencia de 10 kΩ a GND, llamada **pull-down**, lo mantiene en LOW hasta que lo apretás.

Para decidir usamos `if` (si pasa esto…) y `else` (si no…). Por ejemplo, un timbre:

```
void loop() {
  int timbre = digitalRead(4);
  if (timbre == HIGH) {
    tone(8, 440); // suena
  } else {
    noTone(8); // silencio
  }
}
```

:::dato Uno y dos iguales no son lo mismo
`=` **guarda** un valor: `edad = 17`. `==` **compara**: ¿es igual a 17? Confundirlos es uno de los errores más comunes.
:::

## Ni todo ni nada: valores intermedios

`analogRead` lee un pin analógico y devuelve un número de **0 a 1023**. Cero es 0 V y 1023 es 5 V.

:::tocar Si analogRead devuelve más o menos 512, ¿qué tensión hay?
Es la mitad de 1023, así que hay **unos 2,5 V**.
:::

Para la salida usamos `analogWrite`, que va de **0 a 255**. En realidad, el pin sigue prendiendo y apagando, pero tan rápido que tu ojo ve un brillo parejo. Eso es **PWM**.

:::demo Más tiempo prendido | Menos tiempo prendido
![Una señal que pasa poco tiempo prendida da poca luz. Al tocar el botón, pasa más tiempo prendida y da más luz](imagenes/pwm.svg)
:::

En la placa UNO solo funciona en los pines marcados con **~**: 3, 5, 6, 9, 10 y 11.

La función `map` pasa un número de una escala a otra. Por ejemplo, para mover un motor servo, que gira de 0 a 180 grados:

`int angulo = map(lectura, 0, 1023, 0, 180);`

## Mirar por dentro: el Serial Monitor

Cuando algo no anda, no adivines: pedile a la placa que te cuente. `Serial.begin(9600)` abre la comunicación y `Serial.println(dato)` escribe en la pantalla de la compu.

## Un sensor de luz

La **LDR** cambia su resistencia según la luz. Arduino no mide resistencia, mide tensión. Por eso se la pone en serie con otra resistencia fija: entre las dos se reparten los 5 V, y ese reparto cambia con la luz. Se llama **divisor de tensión**.

El programa compara la lectura con un número que elegís vos: el **umbral**. De un lado hace una cosa y del otro, otra.

:::demo Que se haga de noche | Que se haga de día
![Una farola apagada de día. Al tocar el botón se hace de noche y se enciende](imagenes/farola.svg)
:::

## Más de dos posibilidades

Con `else if` podés sumar casos. Este ejemplo avisa cómo está un tanque de agua:

```
if (nivel < 200) {
  Serial.println("Vacio");
} else if (nivel < 800) {
  Serial.println("Por la mitad");
} else {
  Serial.println("Lleno");
}
```

Arduino pregunta **en orden** y se queda con la primera que se cumple.

:::tocar Si nivel vale 500, ¿qué escribe?
**Por la mitad.** No es menor que 200, pero sí es menor que 800.
:::

## Cuando no funciona

Le pasa a todo el mundo. Buscá de lo más simple a lo más complejo:

1. ¿El LED está del lado correcto?
2. ¿El **GND** está conectado?
3. ¿El número de pin del programa es el del cable?
4. ¿Falta un punto y coma o una llave?
5. ¿Qué dice el Serial Monitor?

## Para repasar

- `setup()` una vez, `loop()` siempre.
- **Digital**: dos valores. **Analógico**: valores intermedios.
- `digitalRead` y `analogRead` leen. `digitalWrite` y `analogWrite` escriben.
- `if` y `else` hacen que el programa **decida**.
- El **umbral** es el número que separa un caso del otro.
- Sensor, programa y acción: eso es automatizar.

*Fuentes: cuadernillo anual y planificación de la materia (2027). Documentación oficial de Arduino: «Button», «analogWrite()» y «Digital Read Serial». Los programas de ejemplo son propios de esta lectura.*
