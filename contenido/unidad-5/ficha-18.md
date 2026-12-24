:::nota Diagnosticar la red desde la consola
Cada dispositivo de una red tiene una **dirección IP** (como una dirección postal). La **máscara de subred** indica qué parte es la red, la **puerta de enlace** es el router y el **DNS** traduce nombres (google.com) en direcciones IP. Para probar la red abrimos la consola: tecla Windows, escribir `cmd` y Enter.
:::

```consola Símbolo del sistema (cmd)
C:\Users\alumno> ipconfig

Adaptador de Ethernet:
 Dirección IPv4. . . : 192.168.0.15
 Máscara de subred . : 255.255.255.0
 Puerta de enlace  . : 192.168.0.1

C:\Users\alumno> ping 8.8.8.8
Respuesta desde 8.8.8.8: bytes=32 tiempo=18ms TTL=117
```

*Ejemplo de resultados en la consola*

| Comando | Qué hace | Pregunta para responder | Mi resultado |
|---|---|---|---|
| ipconfig /all | Muestra la configuración de red | Anotá tu IP, máscara y puerta de enlace |  |
| ping 8.8.8.8 | Prueba si llega a un equipo y cuánto tarda | ¿Cuántos ms tardó? ¿Se perdieron paquetes? |  |
| tracert google.com | Muestra el camino de los datos | ¿Cuántos saltos hicieron los datos? |  |
| nslookup youtube.com | Consulta el DNS | ¿Qué IP tiene YouTube? |  |
| netstat -an | Lista las conexiones activas | ¿Cuántas dicen ESTABLISHED? |  |
| arp -a | Muestra los equipos conocidos de la red local | ¿Cuántos dispositivos reconoce tu PC? |  |

### 1 · Un compañero dice “no tengo internet”. Hace ping 8.8.8.8 y funciona, pero ping google.com no. ¿Dónde está el problema?
