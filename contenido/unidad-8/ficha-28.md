:::nota ¿Qué es Arduino?
Arduino es una **placa con un microcontrolador**: una pequeña computadora que lee **entradas** (botones, sensores) y controla **salidas** (LED, motores, sonidos) según un programa que escribimos en lenguaje **C++**. Funciona con 5 V de corriente continua.
:::

### 1 · Escribí qué es cada parte señalada: pines digitales (0 a 13), pines analógicos (A0 a A5), conector USB, conector de alimentación, pines de energía (5V, GND), microcontrolador.

![Placa Arduino UNO con seis partes señaladas con números del 1 al 6](imagenes/uno.svg)

| N.° | Parte |
|---|---|
| 1 |  |
| 2 |  |
| 3 |  |
| 4 |  |
| 5 |  |
| 6 |  |

:::nota Estructura de un programa
```
void setup() { // se ejecuta UNA vez al encender
  pinMode(13, OUTPUT); // el pin 13 es una salida
}

void loop() { // se repite SIEMPRE
  digitalWrite(13, HIGH); // enciende el LED (5 V)
  delay(1000); // espera 1000 ms = 1 segundo
  digitalWrite(13, LOW); // apaga el LED (0 V)
  delay(1000);
}
```
:::

### 2 · Modificá el programa para que el LED parpadee rápido (encendido 200 ms y apagado 200 ms). ¿Qué líneas cambiaste?
