![Los pines 13, 12 y 11 van, cada uno con una resistencia de 220 Ω, al LED rojo, al amarillo y al verde. Los tres vuelven a GND](imagenes/semaforo.svg)

*Conexión de los tres LED con sus resistencias*

### 1 · Completá el programa del semáforo: verde 5 s, amarillo 2 s, rojo 5 s.

```
void setup() {
  pinMode(13, ________);
  pinMode(12, ________);
  pinMode(______, OUTPUT);
}

void loop() {
  digitalWrite(11, HIGH); // verde
  delay(________);
  digitalWrite(11, ______);
  digitalWrite(______, HIGH); // amarillo
  delay(2000);
  digitalWrite(12, LOW);
  digitalWrite(13, ______); // rojo
  delay(5000);
  ____________________________;
}
```

### 2 · Armá el circuito en Tinkercad, cargá el programa y probalo. ¿Funcionó la primera vez? Si no, ¿qué error encontraste?

### 3 · Desafío: agregá un semáforo peatonal con dos LED más (rojo y verde) que funcione al revés que el de los autos. ¿Qué pines usaste?
