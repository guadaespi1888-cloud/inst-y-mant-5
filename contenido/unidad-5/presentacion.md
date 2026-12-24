# ¿Cómo llega un video a tu celular?

Dibujalo en un papel, en un minuto. Después lo comparamos.

:::demo Ver el camino | Empezar de nuevo
![El video sale del servidor, pasa por internet y por el router de tu casa, y llega al celular](imagenes/viaje.svg)
:::
---
# ¿Qué es una red?

Dispositivos conectados para **compartir** información y recursos.

:::tocar ¿Dos celulares que se pasan una foto por Bluetooth?
**Sí**, son una red: muy chiquita y por un rato.
:::
:::tocar ¿Qué recursos se comparten en una escuela?
Internet, impresoras, carpetas.
:::
---
# De la chica a la grande

- **PAN**: alrededor tuyo.
- **LAN**: un edificio. **WLAN**, si es por Wi-Fi.
- **MAN**: una ciudad.
- **WAN**: países enteros.

:::tocar Un banco con sucursales en todo el país, ¿qué usa?
**WAN.**
:::
---
# ¿Quién hace qué?

:::tocar Une tu red con internet
El **router**.
:::
:::tocar Une por cable los equipos de una misma red
El **switch**.
:::
:::tocar Da señal Wi-Fi
El **access point**.
:::
:::tocar Está dentro de cada equipo
La **placa de red**.
:::
---
# Seguimos un cable

Busquen el router de la escuela con su docente.

- ¿Por dónde **entra** internet?
- ¿Cuántos cables **salen**?
- ¿Hay un switch cerca?

Miren sin desenchufar nada.
---
# La forma de la red

- **Bus**: un cable principal para todos.
- **Anillo**: cada uno con el siguiente, en círculo.
- **Estrella**: todos a un aparato central.
- **Malla**: varios caminos.

Ármenlas con **sus cuerpos y un hilo**, de a cinco.
---
# Un archivo en la estrella

:::demo Mandar un archivo | Volver a empezar
![Cinco equipos unidos a un switch. Al tocar el botón, un archivo va de un equipo a otro pasando por el switch](imagenes/estrella.svg)
:::

¿Y si se apaga el **switch**? Discútanlo.
---
# Cable, luz o aire

¿Qué usarías en cada caso?

:::tocar Dos edificios a 800 metros
**Fibra óptica.** El UTP llega hasta 100 metros.
:::
:::tocar Una tablet que se mueve por el local
**Wi-Fi.**
:::
:::tocar Una PC fija a 5 metros del switch
**UTP**: barato y estable.
:::

Seguimos con la **Ficha 16**.
---
# Un cable cortado

Pasen el cable de mano en mano.

- ¿Cuántos hilos tiene?
- ¿Cómo están agrupados?
- ¿Por qué estarán **trenzados**?

:::tocar La razón del trenzado
Para que las **interferencias** molesten menos.
:::
---
# Destrenzar y ordenar

:::demo Destrenzar y ordenar | Volver a trenzar
![Cuatro pares trenzados que salen del cable. Al tocar el botón, los ocho hilos quedan derechos y en orden](imagenes/trenzado.svg)
:::

En el taller usamos la norma **T568B**.
---
# Dos normas, una regla

![Orden de los ocho hilos en la norma T568A y en la norma T568B](imagenes/normas.svg)

Cable directo: **la misma norma** en las dos puntas.
---
# ¿Por qué no pasó la prueba?

Tres cables inventados. ¿Qué revisarías?

:::tocar La luz 4 no prende
El **hilo 4** no hace contacto: no llegó al fondo o no se crimpeó bien.
:::
:::tocar Las luces 1 y 2 prenden cambiadas
Hay **dos hilos invertidos** en una punta.
:::
:::tocar Anda, pero se corta al moverlo
La **cubierta** quedó fuera de la ficha.
:::

Armamos el nuestro con la **Ficha 17**.
---
# ¿Es mi PC o es internet?

Alguien grita: «¡No anda internet!». ¿Por dónde empezás?

- ¿Les pasa a **todos** o a **uno**?
- ¿El cable está enchufado?
- ¿El Wi-Fi está prendido?

Primero lo simple. Después, la consola.
---
# Cada uno con su dirección

```consola Ejemplo inventado
C:\> ipconfig
Dirección IPv4 . . : 192.168.1.40
Máscara  . . . . . : 255.255.255.0
Puerta de enlace . : 192.168.1.1
```

:::tocar ¿Cuál es la dirección del router?
**192.168.1.1**, la puerta de enlace.
:::
---
# La agenda de internet

:::demo Buscar el nombre | Empezar de nuevo
![Tu PC le pregunta al servidor DNS por un nombre. El DNS contesta con un número y la PC llega al sitio web](imagenes/dns.svg)
:::

El **DNS** traduce nombres en números.
---
# ping: ¿estás ahí?

```consola Ejemplo inventado
C:\> ping 192.168.1.1
Tiempo de espera agotado.
```

:::tocar Es la dirección del router y no contesta. ¿Dónde buscás?
**Cerca**: cable, Wi-Fi o router. Todavía no es culpa de internet.
:::

Probamos los demás en la **Ficha 18**.
---
# Mi empresa informática

En grupos de 2 o 3, para hoy:

- Elijan un **rubro**.
- Inventen un **nombre**.
- Anoten cuántas personas trabajan y **qué hace cada una**.

La consigna completa está en la **Ficha 19**.
---
# Ensayo de la exposición

Cada grupo le cuenta su proyecto a otro, en **3 minutos**.

- ¿Se entendió qué hace la empresa?
- ¿Cada equipo tiene un **porqué**?
- ¿El diagrama se lee de lejos?

Den **una** felicitación y **una** sugerencia.
---
# Lo que te llevás

- El **router** une redes. El **switch**, equipos.
- La topología es la **forma** de la red.
- Misma norma en las dos puntas.
- Diagnosticá **de lo cercano a lo lejano**.

Seguí con las **fichas 16 a 20**.
