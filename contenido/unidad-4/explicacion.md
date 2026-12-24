Apretás el botón y en unos segundos ya estás usando la compu. En ese ratito pasó un montón: la máquina se revisó a sí misma, buscó dónde estaba el sistema y lo cargó. Entender ese camino es lo que te permite instalar un sistema operativo desde cero.

## Los primeros segundos

:::demo Encender | Apagar
![Tres pasos: el BIOS/UEFI prueba el hardware, busca desde dónde arrancar y carga el sistema operativo](imagenes/arranque.svg)
:::

El **BIOS** es un programa grabado en la placa madre. Funciona antes que Windows o Linux, y aunque no haya disco. **UEFI** es su versión moderna: arranca más rápido, acepta discos más grandes y muchas veces se maneja con el mouse.

Es como abrir un local a la mañana: primero revisás que haya luz y que todo ande, después buscás las llaves y recién ahí atendés.

:::tocar ¿Por qué el BIOS no está guardado en el disco?
Porque tiene que funcionar **antes** de encontrar el disco. Por eso vive en un chip de la placa.
:::

## El orden de arranque

El BIOS tiene una lista con los lugares donde puede haber un sistema: el disco, un pendrive o la red. Los prueba **en orden** y usa el primero que sirve. Esa lista es el **orden de booteo**.

Para entrar a esa pantalla se toca una tecla apenas encendés. Suele ser **Supr**, **F2** o **F12**, según la marca. Casi siempre aparece escrita unos segundos en la pantalla.

:::nota Mirá antes de tocar
En el BIOS se cambia una sola cosa por vez. Si no sabés qué hace una opción, no la toques. Y si te perdiste, salí **sin guardar**.
:::

## Qué necesitás para instalar

- **Una imagen ISO**: un archivo que contiene el instalador completo del sistema. Se baja siempre de la página oficial.
- **Un pendrive booteable**: no alcanza con copiarle el archivo. Un programa lo prepara para que la PC pueda arrancar desde él. Para Windows, Microsoft pide uno vacío de **8 GB o más**, porque se borra todo lo que tenga.
- **Los datos del usuario a salvo**, en otro lugar.

:::dato ¿Y la licencia?
Windows es un programa **pago**: se instala con una licencia legal. Muchas versiones de **Linux** son libres y gratuitas, y sirven para darle otra vida a una máquina vieja.
:::

## Particiones y formato

Una **partición** es una división del disco. Un mismo disco puede comportarse como si fueran dos.

:::demo Dividir el disco | Volver a unirlo
![Un disco con una sola partición. Al tocar el botón, queda dividido en Sistema y Mis archivos](imagenes/particion.svg)
:::

**Formatear** es preparar una partición para guardar archivos. Al hacerlo, lo que había deja de estar disponible. Por eso, en esa pantalla del instalador, se lee dos veces antes de tocar «Siguiente».

:::tocar Un disco de 480 GB tiene una partición de 200 GB para el sistema. ¿Cuánto queda para la otra?
480 − 200 = **280 GB**.
:::

## Practicar sin miedo: la máquina virtual

**VirtualBox** crea una computadora simulada dentro de la tuya. Tiene su propio disco, su propia memoria y su propio BIOS, pero todo es un programa.

- Podés instalar un sistema, equivocarte y empezar de nuevo.
- Lo que rompas ahí adentro no afecta a la PC de verdad.
- Se borra como cualquier archivo.

## Los drivers

El sistema operativo no conoce de memoria todas las impresoras y placas del mundo. Necesita un programa que le explique cómo usar cada una: el **driver** o controlador.

:::demo Instalar el driver | Sacarlo
![El sistema operativo y una impresora, sin conexión entre sí. Al tocar el botón, aparece el driver y se entienden](imagenes/driver.svg)
:::

En Windows los ves en el **Administrador de dispositivos**. Un triángulo amarillo avisa que algo de esa línea no está funcionando bien.

:::nota Cuidado con los sitios truchos
Los drivers se bajan de la página del **fabricante** o los trae Windows Update. Las páginas que ofrecen «todos los drivers» muchas veces instalan otras cosas.
:::

## Actualizar y protegerse

Las **actualizaciones** tapan agujeros de seguridad que alguien ya descubrió. Postergarlas durante meses es dejar la puerta abierta.

El **antivirus** ayuda, pero no hace magia. Ningún antivirus te salva de instalar algo que bajaste de cualquier lado.

## Tu copia de seguridad

Pensá en las fotos de tu celular. ¿Existen en algún otro lugar? Si la respuesta es no, están a una caída de perderse.

![Regla 3-2-1: tres copias, dos soportes distintos y una fuera de tu casa](imagenes/tres21.svg)

:::tocar Tenés tus fotos en la compu y una copia en otra carpeta de la misma compu. ¿Cumple la regla?
**No.** Es un solo soporte. Si se rompe ese disco, se pierden las dos.
:::
:::tocar ¿Por qué una tiene que estar fuera de tu casa?
Porque un robo, un incendio o una inundación puede llevarse **todo** lo que está en el mismo lugar.
:::

Una copia que nunca probaste no es segura. Cada tanto, abrí un archivo del backup y fijate que funcione.

## Para repasar

- El **BIOS/UEFI** prueba el hardware y busca desde dónde arrancar.
- El **orden de booteo** decide qué se prueba primero.
- Un pendrive **booteable** está preparado para arrancar la PC.
- **Formatear** deja una partición lista para usar y sin lo que tenía.
- El **driver** une al sistema con cada hardware.
- **3-2-1**: tres copias, dos soportes, una afuera.

*Fuentes: cuadernillo anual y planificación de la materia (2027). Microsoft, «Create installation media for Windows». CISA, «Back up business data», para la regla 3-2-1. Los ejemplos son inventados.*
