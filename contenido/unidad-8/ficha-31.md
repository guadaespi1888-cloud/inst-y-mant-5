:::nota Entradas analógicas, PWM y Serial Monitor
- `analogRead(A0)` lee una tensión entre 0 y 5 V y la convierte en un número de **0 a 1023**.
- `analogWrite(pin, valor)` controla el brillo de un LED con valores de **0 a 255**. Solo funciona en los pines con **~** (3, 5, 6, 9, 10, 11). Esta técnica se llama **PWM**.
- `Serial.begin(9600)` y `Serial.println(dato)` muestran valores en la pantalla de la compu (**Serial Monitor**).

```
void setup() {
  pinMode(9, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int valor = analogRead(A0); // potenciómetro: 0 a 1023
  int brillo = map(valor, 0, 1023, 0, 255);
  analogWrite(9, brillo);
  Serial.println(valor);
  delay(100);
}
```
:::

![Pin 9 con resistencia de 220 Ω y LED a GND. Potenciómetro de 10 kΩ entre 5V y GND, con la pata del medio en A0](imagenes/potenciometro.svg)

*Potenciómetro en A0 y LED en el pin 9 (con ~, admite PWM)*

### 1 · Girá el potenciómetro y anotá lo que muestra el Serial Monitor.

| Posición del potenciómetro | Valor leído (0 a 1023) | Brillo del LED |
|---|---|---|
| Todo a la izquierda |  |  |
| En el medio |  |  |
| Todo a la derecha |  |  |

### 2 · ¿Para qué sirve la función `map`? ¿Por qué hace falta?

### 3 · ¿Qué diferencia hay entre `digitalWrite` y `analogWrite`?
