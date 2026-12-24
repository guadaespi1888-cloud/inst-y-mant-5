:::nota El sensor de luz (LDR)
La **LDR** cambia su resistencia con la luz: con mucha luz tiene poca resistencia y con oscuridad, mucha. Conectada con una resistencia de 10 kΩ (divisor de tensión), Arduino la lee con `analogRead`: **0 = muy oscuro, 1023 = mucha luz**.
:::

![Pin 8 con resistencia de 220 Ω y LED a GND. LDR entre 5V y A0, y resistencia de 10 kΩ entre A0 y GND](imagenes/ldr.svg)

*LDR en A0 (con resistencia de 10 kΩ a GND) y LED en el pin 8*

### 1 · Completá el programa para que el LED se encienda cuando la luz sea menor a 300.

```
void setup() {
  pinMode(8, ________);
  Serial.begin(______);
}

void loop() {
  int luz = ______________(A0);
  Serial.println(luz);
  if (luz ____ 300) {
    digitalWrite(8, ______);
  } else {
    digitalWrite(8, ______);
  }
  delay(500);
}
```

### 2 · Medí con el Serial Monitor (o el control de luz de Tinkercad):

| Situación | Valor de luz |
|---|---|
| Luz del aula |  |
| Tapando el sensor con la mano |  |
| Con la linterna del celular |  |

### 3 · ¿Por qué conviene ajustar el número 300 según el lugar donde se instale el sensor?
