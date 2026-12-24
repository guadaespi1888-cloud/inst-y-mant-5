# ¿Qué se prende solo en tu casa?

Nadie aprieta nada y, sin embargo, funciona. Hagan una lista entre todos.

:::tocar ¿Qué tienen en común?
Algo **mide**, algo **decide** y algo **actúa**.
:::
---
# Una compu del tamaño de tu mano

Arduino lee **entradas** y controla **salidas**, según tu programa.

:::tocar Un botón, ¿qué es?
**Entrada.**
:::
:::tocar Un LED
**Salida.**
:::
:::tocar Un sensor de temperatura
**Entrada.**
:::
:::tocar Un motor
**Salida.**
:::
---
# Antes de conectar

:::nota Seguridad
- Se arma con la placa **desconectada**.
- Solo **5 V o 9 V**.
- Cada LED con su **resistencia**.
- **5V** y **GND** nunca se tocan.
:::

Seguimos con las partes de la placa en la **Ficha 28**.
---
# Una vez y para siempre

- `setup()` se ejecuta **una vez**: poner la mesa.
- `loop()` se repite **siempre**: la rutina.

:::tocar Lavarte los dientes cada noche, ¿dónde iría?
En `loop()`.
:::
:::tocar Comprar el cepillo
En `setup()`.
:::
---
# Prender y apagar

:::demo Mandar HIGH | Mandar LOW
![Arduino con el pin 13 en LOW y el LED apagado. Al tocar el botón, HIGH y el LED encendido](imagenes/blink.svg)
:::

`delay(1000)` espera **un segundo**.
---
# ¿Qué hace este programa?

```
void loop() {
  digitalWrite(7, HIGH);
  digitalWrite(6, LOW);
  delay(500);
  digitalWrite(7, LOW);
  digitalWrite(6, HIGH);
  delay(500);
}
```

:::tocar Respuesta
Dos luces que **se turnan**, cada medio segundo.
:::
---
# Miramos un semáforo

Video o ventana: cronometren uno de verdad.

- ¿Cuánto dura cada luz?
- ¿En qué **orden** van?
- ¿Alguna vez hay **dos** prendidas?

Con esos datos se escribe el programa.
---
# Prueba cruzada

Armen el semáforo de la **Ficha 29** y cámbienlo con otra pareja.

- ¿Cumple los tiempos?
- ¿El orden es correcto?
- ¿Se entiende el programa?

Si algo falla, **no lo arreglen**: explíquenle qué vieron.
---
# ¿Cómo sabe el ascensor que apretaste?

:::tocar El botón
Es una **entrada digital**: apretado o suelto.
:::
:::tocar digitalRead(pin)
Pregunta: **¿está apretado ahora?**
:::
:::tocar ¿Cuántas veces pregunta?
Miles por segundo, porque está en `loop()`.
:::
---
# El pin que flota

![Pin 13 con un LED. De 5V sale un pulsador que llega al pin 2, con una resistencia de 10 kΩ a GND](imagenes/pulsador.svg)

Sin la resistencia **pull-down**, el pin suelto lee **cualquier cosa**.
---
# Si pasa esto… si no…

```
if (timbre == HIGH) {
  tone(8, 440); // suena
} else {
  noTone(8); // silencio
}
```

Escriban en papel un «si… si no…» de **su día**. Lo leemos en voz alta.

Seguimos con la **Ficha 30**.
---
# ¿Prendido, apagado o más o menos?

El brillo de tu pantalla no es todo o nada.

:::tocar analogRead(A0)
Lee de **0 a 1023**.
:::
:::tocar analogWrite(9, valor)
Escribe de **0 a 255**, solo en pines con **~**.
:::
:::tocar Si leo 1023, ¿cuántos voltios hay?
**5 V.**
:::
---
# Un truco para tus ojos

:::demo Más tiempo prendido | Menos tiempo prendido
![Una señal que pasa poco tiempo prendida da poca luz. Al tocar el botón, pasa más tiempo prendida y da más luz](imagenes/pwm.svg)
:::

Se llama **PWM**. ¿Por qué no lo ves parpadear?
---
# Que la placa te cuente

```
Serial.begin(9600);
Serial.println(valor);
```

El **Serial Monitor** muestra lo que Arduino está leyendo.

:::tocar ¿Para qué sirve si el LED no prende?
Para saber si el problema está en la **lectura** o en la **salida**.
:::

Seguimos con la **Ficha 31**.
---
# Tapá el sensor

:::demo Que se haga de noche | Que se haga de día
![Una farola apagada de día. Al tocar el botón se hace de noche y se enciende](imagenes/farola.svg)
:::

La **LDR** cambia con la luz. El **umbral** es el número que separa un caso del otro.
---
# ¿Qué umbral pondrías?

Un sensor inventado de humedad lee **900** con la tierra seca y **300** con la tierra mojada. ¿Cuándo regás?

:::tocar Una respuesta posible
Cuando lea **más de 600**: está en el medio.
:::
:::tocar ¿Hay una sola respuesta correcta?
**No.** Se prueba y se ajusta.
:::

Seguimos con la **Ficha 32**.
---
# Más de dos caminos

```
if (nivel < 200) {
  Serial.println("Vacio");
} else if (nivel < 800) {
  Serial.println("Por la mitad");
} else {
  Serial.println("Lleno");
}
```

:::tocar Si nivel vale 500, ¿qué escribe?
**Por la mitad.**
:::
---
# El proyecto: farola automática

Leemos la **Ficha 33** y se organizan.

- Quién **dibuja**, quién **programa**, quién **prueba**.
- Primero **un** LED. Cuando anda, el otro.
- Cada error se **anota**: suma en el registro.

Antes de presentar, ensayen explicar el programa **línea por línea**.
---
# Lo que te llevás

- Medir, decidir y actuar: eso es **automatizar**.
- Digital: dos valores. Analógico: intermedios.
- `if` y `else` toman decisiones.
- Si no funciona, **no adivines**: mirá el Serial Monitor.

Seguí con las **fichas 28 a 34**.
