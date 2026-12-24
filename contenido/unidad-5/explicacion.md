Tocás «reproducir» y aparece un video que está guardado a miles de kilómetros. En menos de un segundo, tu pedido salió del celular, pasó por tu router, cruzó varias redes y volvió con la respuesta. En esta unidad vas a ver ese recorrido y a armar un pedacito con tus manos.

## El viaje de un video

:::demo Ver el camino | Empezar de nuevo
![El video sale del servidor, pasa por internet y por el router de tu casa, y llega al celular](imagenes/viaje.svg)
:::

El video no viaja entero. Se corta en pedacitos llamados **paquetes**, que se vuelven a armar cuando llegan. Por eso podés mirar el principio mientras el resto todavía viaja.

## Redes según su tamaño

- **PAN**: unos pocos metros, alrededor tuyo. Tus auriculares con Bluetooth.
- **LAN**: una casa, una escuela, una oficina.
- **WLAN**: una LAN sin cables, por Wi-Fi.
- **MAN**: una ciudad. Por ejemplo, las cámaras de un municipio.
- **WAN**: une lugares muy lejanos. Internet es la más grande.

:::tocar Un banco une sus sucursales de todo el país. ¿Qué tipo de red es?
**WAN**: conecta lugares muy lejanos entre sí. Adentro de cada sucursal hay una **LAN**.
:::

## Quién es quién

- **Router**: une redes distintas. En tu casa, une tu red con internet.
- **Switch**: conecta por cable los equipos de **una misma** red.
- **Access point**: da señal Wi-Fi.
- **Placa de red**: la pieza de cada equipo que le permite conectarse.

:::dato Tu «módem» es varios aparatos en uno
La cajita que deja la empresa de internet suele ser router, switch y access point al mismo tiempo. Por eso tiene antenas y también varios agujeros para cables.
:::

## La forma de la red

La **topología** es la forma en que se conectan los equipos.

- **Bus**: todos cuelgan de un mismo cable principal.
- **Anillo**: cada equipo se une con el siguiente, hasta cerrar un círculo.
- **Estrella**: todos van a un aparato central.
- **Malla**: hay varios caminos entre los equipos.

:::demo Mandar un archivo | Volver a empezar
![Cinco equipos unidos a un switch. Al tocar el botón, un archivo va de un equipo a otro pasando por el switch](imagenes/estrella.svg)
:::

Para encontrar ventajas y desventajas, hacele siempre las mismas preguntas a cada forma: ¿qué pasa si se corta un cable?, ¿y si falla un aparato?, ¿cuánto cable hace falta?, ¿es fácil sumar un equipo?

## Por dónde viajan los datos

- **UTP**: cable de cobre. Es barato y sirve hasta **100 metros**.
- **Fibra óptica**: un hilo muy fino que lleva **luz**. Es veloz y llega lejísimos, pero es delicado.
- **Radio**: Wi-Fi. Es cómodo, pero las paredes y la distancia lo debilitan.

:::tocar El depósito está a 250 metros de la oficina. ¿Alcanza un solo cable UTP?
**No**: el máximo es 100 metros. Conviene **fibra óptica**.
:::

## El cable por dentro

Un UTP tiene ocho hilos, agrupados en cuatro pares. Cada par está **trenzado** para que las interferencias molesten menos.

:::demo Destrenzar y ordenar | Volver a trenzar
![Cuatro pares trenzados que salen del cable. Al tocar el botón, los ocho hilos quedan derechos y en orden](imagenes/trenzado.svg)
:::

Para conectarlos hay dos normas de colores, **T568A** y **T568B**. Lo que importa es que las dos puntas de un cable directo usen **la misma**. En el taller vamos a usar la **B**.

Los errores más comunes:

- Un hilo que no llegó al fondo de la ficha.
- Dos colores cambiados de lugar.
- La cubierta quedó afuera y el cable se corta al moverlo.
- Destrenzar de más, que debilita la señal.

## Direcciones y nombres

Cada equipo tiene una **dirección IP**, un número que lo identifica en la red. Pero nadie se acuerda de números: usamos nombres. El **DNS** es la agenda que los traduce.

:::demo Buscar el nombre | Empezar de nuevo
![Tu PC le pregunta al servidor DNS por un nombre. El DNS contesta con un número y la PC llega al sitio web](imagenes/dns.svg)
:::

- **Máscara de subred**: dice qué parte de la dirección es la red.
- **Puerta de enlace**: la dirección del router, la salida hacia afuera.

## ¿Es mi PC o es internet?

La consola te deja probar por partes, de lo más cercano a lo más lejano.

- `ipconfig` muestra tu dirección, tu máscara y tu puerta de enlace.
- `ping` manda un mensajito y mide cuánto tarda la respuesta, en milisegundos.
- `tracert` muestra los routers por los que pasa.
- `nslookup` le pregunta al DNS por un nombre.
- `netstat` lista las conexiones abiertas.
- `arp` muestra los equipos de tu red que tu PC conoce.

```consola Ejemplo inventado
C:\> ping 192.168.1.1
Tiempo de espera agotado.
Tiempo de espera agotado.
```

:::tocar Esa dirección es la del router y no contesta. ¿Dónde buscás primero?
**Cerca tuyo**: el cable, el Wi-Fi o el router. Si ni siquiera llegás al router, todavía no tiene sentido culpar a internet.
:::

:::nota Solo en tu red
Estos comandos sirven para diagnosticar **tus** equipos o los del aula. No se usan para curiosear en redes ajenas.
:::

## Para repasar

- Una red comparte información y recursos.
- El **router** une redes. El **switch** une equipos de la misma red.
- La topología es la **forma** de la conexión.
- UTP hasta 100 metros. Más lejos, fibra.
- Cable directo: **la misma norma** en las dos puntas.
- El **DNS** traduce nombres en direcciones IP.
- Para diagnosticar, probá de lo más cercano a lo más lejano.

*Fuentes: cuadernillo anual y planificación de la materia (2027). Cloudflare Learning Center, «What is a router?», «What is a network switch?» y «What is a LAN?». Belden, «Deciphering RJ45 color codes». Los casos son inventados.*
