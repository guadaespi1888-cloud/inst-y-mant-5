:::nota ¿Qué pasa cuando encendemos la computadora?
1) El **BIOS/UEFI** (programa grabado en la placa) prueba el hardware. 2) Busca un dispositivo de arranque según el **orden de booteo**. 3) Carga el **sistema operativo** (Windows, Linux...), que administra el hardware y los programas.

Para instalar un sistema operativo se usa un **pendrive booteable** y se cambia el orden de arranque para que la PC inicie desde él.
:::

```consola SETUP UTILITY · Boot
Boot Option #1 [USB: Kingston 16GB]
Boot Option #2 [SSD: Samsung 256GB]
Boot Option #3 [Network PXE]

Secure Boot    [Enabled]
Boot Mode      [UEFI]

F10: Guardar y salir
ESC: Salir
+/-: Cambiar orden
```

*Pantalla de configuración de arranque (UEFI)*

### 1 · Según la pantalla, ¿desde qué dispositivo va a arrancar la PC? ¿Qué tecla guarda los cambios?

### 2 · Ordená los pasos de la instalación (1 a 8).

| Orden | Paso |
|---|---|
|  | Crear el pendrive booteable con la imagen del sistema |
|  | Hacer copia de seguridad de los datos del usuario |
|  | Entrar al BIOS/UEFI y poner el USB primero |
|  | Elegir idioma, teclado y versión |
|  | Crear o elegir la partición y formatear |
|  | Esperar la copia de archivos y los reinicios |
|  | Crear el usuario y la contraseña |
|  | Instalar drivers y actualizaciones |

### 3 · ¿Por qué hay que hacer una copia de seguridad antes de formatear?

:::dato
**Práctica segura:** en clase vamos a instalar en una **máquina virtual** (VirtualBox), una computadora simulada dentro de otra. Si algo sale mal, no se rompe nada.
:::
