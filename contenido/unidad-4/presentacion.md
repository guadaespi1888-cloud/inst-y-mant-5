# ¿Qué pasa al encender?

Tocás el botón y a los segundos ya está. ¿Qué hizo la compu en ese ratito?

:::demo Encender | Apagar
![Tres pasos: el BIOS/UEFI prueba el hardware, busca desde dónde arrancar y carga el sistema operativo](imagenes/arranque.svg)
:::
---
# Un programa que vive en la placa

- El **BIOS/UEFI** funciona antes que Windows.
- Está en un **chip**, no en el disco.

:::tocar ¿Por qué no está en el disco?
Porque tiene que funcionar **antes** de encontrarlo.
:::
:::tocar ¿Qué lo mantiene en hora?
La **pila CMOS**.
:::
---
# ¿Desde dónde arranco?

El BIOS tiene una **lista** y la prueba en orden.

:::tocar En la lista está primero la red y segundo el disco. La red no contesta. ¿Qué pasa?
Pasa al siguiente: arranca desde el **disco**.
:::
:::tocar ¿Cómo se llama esa lista?
**Orden de booteo.**
:::
---
# Entrar al BIOS

Apenas encendés, tocás una tecla. Suele ser **Supr**, **F2** o **F12**.

:::nota Mirá antes de tocar
Un cambio por vez. Si te perdiste, salí **sin guardar**.
:::

Miramos juntos el de una PC del aula.
---
# ¿Alcanza con copiar el archivo?

Votá **sí** o **no**: copio el instalador a un pendrive y ya puedo arrancar.

:::tocar Respuesta
**No.** Tiene que ser **booteable**: un programa lo prepara para arrancar.
:::
:::tocar ¿Y qué pasa con lo que tenía el pendrive?
**Se borra.** Usá uno vacío, de 8 GB o más.
:::
---
# ¿Windows o Linux?

Debate en grupos. Caso inventado: una biblioteca tiene 6 compus viejas y **nada de plata**.

- ¿Qué instalarían?
- ¿Qué problema puede tener la gente?

:::tocar Un dato para decidir
Windows necesita una **licencia paga**. Muchas versiones de Linux son **gratuitas**.
:::
---
# Un disco, dos espacios

:::demo Dividir el disco | Volver a unirlo
![Un disco con una sola partición. Al tocar el botón, queda dividido en Sistema y Mis archivos](imagenes/particion.svg)
:::

¿Qué guardarías en cada uno?
---
# La pantalla más peligrosa

Cuando el instalador pregunta **en qué partición**, frená.

- Leé el **tamaño** de cada una.
- Compará con lo que esperabas.
- Preguntá si tenés dudas.

:::tocar ¿Por qué tanto cuidado?
Porque **formatear** borra lo que hay en la partición elegida.
:::
---
# Una compu adentro de otra

**VirtualBox** simula una computadora completa.

:::tocar Si rompo Windows ahí adentro, ¿se rompe mi PC?
**No.** Es un programa: se borra y se empieza de nuevo.
:::
:::tocar ¿Tiene BIOS propio?
**Sí**, también simulado.
:::
---
# A instalar

En grupos, en la máquina virtual:

- Uno **maneja**, uno **lee en voz alta**, uno **saca capturas**.
- En cada pantalla, digan **qué está pasando**.
- Si aparece un error, anótenlo tal cual.

Seguimos con la **Ficha 14**.
---
# ¿Qué perderías si se rompe tu disco?

Un minuto en silencio. Escribí **tres cosas** que no podrías recuperar.

¿Cuántas de esas tres están guardadas en **otro lugar**?
---
# El driver

:::demo Instalar el driver | Sacarlo
![El sistema operativo y una impresora, sin conexión entre sí. Al tocar el botón, aparece el driver y se entienden](imagenes/driver.svg)
:::

¿De dónde lo bajarías?
---
# ¿Lo bajo o no lo bajo?

Sitios inventados. Pulgar arriba o abajo.

:::tocar La página del fabricante de tu impresora
**Sí.** Es el mejor lugar.
:::
:::tocar «TodosLosDriversGratisYa»
**No.** Suelen instalar cosas que no pediste.
:::
:::tocar Windows Update
**Sí.** Trae muchos drivers solo.
:::
---
# El triángulo amarillo

El **Administrador de dispositivos** muestra todo el hardware.

:::tocar ¿Qué avisa el triángulo amarillo?
Que ese dispositivo **no está funcionando bien**.
:::

Ábranlo en una PC del aula y busquen si hay alguno.
---
# «Actualizar más tarde»

¿Quién lo tocó esta semana?

:::tocar ¿Qué arregla una actualización?
Errores y **agujeros de seguridad**.
:::
:::tocar ¿Con el antivirus alcanza?
**No.** Tampoco sirve si instalás cualquier cosa.
:::
---
# La regla 3-2-1

![Tres copias, dos soportes distintos y una fuera de tu casa](imagenes/tres21.svg)

Una copia que nunca probaste, **no cuenta**.
---
# ¿Cumple la regla?

:::tocar Original en la compu y copia en otra carpeta de la misma compu
**No.** Es un solo soporte.
:::
:::tocar Original en la compu, copia en un pendrive y copia en la nube
**Sí.** Tres copias, soportes distintos y una afuera.
:::
:::tocar Original en el celular y copia en la nube
**Casi.** Falta una copia más.
:::
---
# Lo que te llevás

- El BIOS revisa y busca **desde dónde arrancar**.
- Antes de formatear, **leé dos veces**.
- Sin **driver**, el sistema no se entiende con el hardware.
- **3-2-1** para lo que no querés perder.

Seguí con las **fichas 14 y 15**.
