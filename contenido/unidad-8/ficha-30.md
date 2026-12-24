:::nota Entradas digitales y condicionales
Una **entrada digital** solo puede valer **HIGH** (5 V, apretado) o **LOW** (0 V, suelto). Se lee con `digitalRead(pin)`. Con `if` (si) y `else` (si no) el programa toma decisiones.

```
void setup() {
  pinMode(2, INPUT); // pulsador en el pin 2
  pinMode(13, OUTPUT); // LED en el pin 13
}

void loop() {
  int boton = digitalRead(2);
  if (boton == HIGH) {
    digitalWrite(13, HIGH);
  } else {
    digitalWrite(13, LOW);
  }
}
```
:::

![Pin 13 con resistencia de 220 Ω y LED a GND. De 5V sale un pulsador que llega al pin 2, con una resistencia de 10 kΩ a GND](imagenes/pulsador.svg)

*Pulsador en el pin 2 con resistencia pull-down y LED en el pin 13*

:::dato
**¡Ojo!** El pulsador necesita una resistencia de 10 kΩ entre el pin y GND (resistencia *pull-down*). Si no, el pin “flota” y lee valores al azar.
:::

### 1 · Explicá con tus palabras qué hace el programa.

### 2 · Modificalo para que al apretar el botón el LED **se apague** y al soltarlo se encienda.

### 3 · Desafío: botón de cruce peatonal. Al apretar el pulsador, el semáforo de la Ficha 29 pasa a amarillo y luego a rojo. Escribí las líneas que agregarías.
