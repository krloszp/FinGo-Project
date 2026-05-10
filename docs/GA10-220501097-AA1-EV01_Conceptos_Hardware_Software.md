# GA10-220501097-AA1-EV01: Conceptos y principios de hardware e instalación de software

## Portada
**Nombre del Documento:** Informe sobre conceptos y principios de hardware, software y networking para la fase de implantación.
**Proyecto:** FinGo!
**Evidencia:** GA10-220501097-AA1-EV01
**Fecha:** Abril 2026

---

## 1. Introducción
En la fase de implantación de infraestructuras tecnológicas, especialmente para proyectos de software robustos como la plataforma financiera **FinGo!**, es fundamental comprender los pilares del hardware, la elección correcta del software (sistemas operativos) y las bases del networking. Una infraestructura sólida garantiza que la aplicación sea escalable, segura y mantenga un alto rendimiento frente a las peticiones concurrentes de los usuarios. Este informe consolida los conceptos técnicos clave relacionados con la plataforma seleccionada y los fundamentos de transmisión de datos aplicables al alistamiento de la infraestructura para la puesta en marcha de aplicaciones web y móviles.

## 2. Objetivo
Consolidar los conceptos básicos de sistemas operativos, redes y networking, esenciales para el proceso de alistamiento y estructuración de la infraestructura tecnológica requerida en la fase de implantación del proyecto FinGo!.

## 3. Desarrollo de la Temática

### 3.1. Características del Sistema Operativo Seleccionado
Para el despliegue del proyecto **FinGo!**, la plataforma de preferencia es un sistema operativo tipo **Linux Server (ej. Ubuntu Server o una distribución orientada a contenedores y nube)**. Se elige por su alta sinergia con entornos de desarrollo web (Python/Node.js) y su fiabilidad en entornos de producción. 

Las características fundamentales que debe cumplir este sistema operativo incluyen:
* **Alta Estabilidad y Rendimiento:** Capacidad para manejar múltiples peticiones asíncronas y operaciones de red sin degradación de velocidad o caídas del sistema.
* **Seguridad Robusta:** Sistemas integrados de mitigación de vulnerabilidades (como firewalls iptables/ufw, SELinux/AppArmor) y gestión avanzada de permisos y usuarios, vitales para una aplicación que gestiona datos financieros.
* **Interoperabilidad de Red TCP/IP:** Soporte nativo y optimizado para la pila de red moderna, facilitando la comunicación entre APIs, bases de datos y clientes (navegadores o apps móviles).
* **Escalabilidad y Virtualización:** Compatibilidad total con herramientas de orquestación y virtualización como Docker y Kubernetes, permitiendo despliegues ágiles y modulares.
* **Licencia de Código Abierto:** Reducción de costos de infraestructura que permite reinvertir en la mejora de la aplicación.
* **Consumo de Recursos Optimizado:** Ausencia de interfaz gráfica (GUI) en los servidores para destinar el máximo de CPU y RAM a la ejecución de procesos backend y bases de datos.

### 3.2. Organizaciones que construyen estándares para redes y networking
El diseño y funcionamiento fiable del internet global y los servicios de red de aplicaciones requieren estándares internacionales. Las organizaciones más importantes son:
1. **IEEE (Institute of Electrical and Electronics Engineers):** Crea estándares clave para redes locales y metropolitanas. Ejemplos famosos son el IEEE 802.3 (Ethernet) y el IEEE 802.11 (Wi-Fi).
2. **IETF (Internet Engineering Task Force):** Principal organización responsable del desarrollo de los protocolos de internet. Diseñan y aprueban estándares como IPv4, IPv6, TCP, UDP y HTTP.
3. **ISO (International Organization for Standardization):** Conocida en ambientes de redes principalmente por la creación del **Modelo OSI (Open Systems Interconnection)**, un marco de referencia vital para comprender cómo los datos viajan a través de una red.
4. **ITU-T (International Telecommunication Union - Telecommunication Standardization Sector):** Organismo que define estándares globales para sistemas de telecomunicaciones, cubriendo transmisiones por fibra óptica, redes móviles globales y métodos de compresión (como los estándares V.90 o H.323).
5. **ANSI (American National Standards Institute) e TIA/EIA:** Tienen gran influencia en la definición de especificaciones físicas para cableado estructurado en centros de datos.

### 3.3. Familias de Protocolos de Transmisión y Recepción de Datos
En cuanto a la transmisión, existen dos grandes modelos o familias de protocolos estructurales, aunque a nivel de la capa de transporte se destacan dos protocolos fundamentales:

* **Familia a Nivel de Arquitectura (La Pila TCP/IP):** Es el estándar *de facto* en la actualidad. Se divide en 4 capas (Acceso a red, Internet, Transporte y Aplicación). Reúne los protocolos necesarios para la comunicación global en la web, como IP (para ruteo), ICMP, y los propios protocolos de transporte. 
* **A nivel funcional (Capa de Transporte):** Las dos familias de protocolos encargadas de la transmisión y entrega del flujo de datos son:
    1. **TCP (Transmission Control Protocol):** Orientado a la conexión. Garantiza la entrega de los paquetes de datos y en el orden correcto, verificando si hay errores. Es esencial para descargas de archivos, navegación web (HTTP/HTTPS) e interacciones seguras como el registro de transacciones financieras en **FinGo!**.
    2. **UDP (User Datagram Protocol):** No orientado a la conexión. Envía datos sin verificar la entrega ni el orden, lo cual minimiza la latencia. Se usa para transmisiones de video en vivo (streaming), videojuegos online o consultas DNS locales donde la velocidad es más importante que la perfección de la entrega del 100% de los datos.

### 3.4. Medios de Transmisión (Guiados vs. No Guiados)
Para establecer el soporte físico del networking se establecen dos categorías principales:

**A. Medios Guiados (Alámbricos):**
Constituyen la columna vertebral de los centros de datos donde están alojados los servidores. Confinan las señales electromagnéticas o de luz a lo largo de un camino físico (el cable).
* **Par Trenzado (UTP/STP):** Cables de cobre entrelazados usados en redes locales (LAN) para conexiones de servidores o equipos finales.
* **Cable Coaxial:** Compuesto por un conductor central y una malla de blindaje. Usado en redes de televisión y cableado de banda ancha de algunos proveedores de internet (HFC).
* **Fibra Óptica:** Transmite pulsos de luz rebotando a través de hilos muy delgados de vidrio o plástico. Ofrece la mayor capacidad de ancho de banda y menor atenuación, indispensable para interconectar grandes infraestructuras en la red global y enlaces troncales (Backbone).

**B. Medios No Guiados (Inalámbricos):**
Propagan las señales electromagnéticas a través del espacio libre como medio, permitiendo movilidad. Son las tecnologías empleadas por los clientes desde sus dispositivos móviles o portátiles.
* **Radiofrecuencia (Ondas de Radio):** Base para la gran mayoría de redes inalámbricas contemporáneas. Ejemplos incluyen el Wi-Fi, Bluetooth y la red de telefonía celular (4G/5G).
* **Microondas:** Transmisiones de alta frecuencia usadas en enlaces terrestres (línea de vista directa entre antenas) o enlaces satelitales a gran distancia.
* **Infrarrojos:** Usada en el espectro luminoso que no percibe el ojo humano para enlaces directos de corto alcance (ej: mandos a distancia).

## 4. Conclusiones
* Para el correcto despliegue e implantación de aplicaciones como FinGo!, es obligatorio seleccionar un sistema operativo que favorezca la interoperabilidad y el alto rendimiento, siendo el ecosistema de servidores Linux la decisión técnica más recomendable por costo/beneficio y seguridad.
* El correcto funcionamiento de las intercomunicaciones globales reposa en los estándares definidos por IEEE e IETF, siendo el modelo basado en la suite TCP/IP irremplazable a la fecha.
* Conocer la diferenciación entre protocolos orientados a la conexión (TCP) y medios de transmisión es crucial al momento de dimensionar el hardware de los servidores en los que nuestro software residirá. La infraestructura guiada en el backend combinada con la accesibilidad de medios no guiados en el frontend es la norma operativa tecnológica del mundo del software actual.

## 5. Referencias Bibliográficas
* Kurose, J. F., & Ross, K. W. (2017). _Redes de computadoras: un enfoque descendente_ (7ma ed.). Pearson.
* Tanenbaum, A. S., & Wetherall, D. J. (2012). _Redes de computadoras_ (5ta ed.). Pearson.
* Sommerville, I. (2011). _Ingeniería de Software_ (9na ed.). Addison-Wesley.
* Documentación oficial de IEEE e IETF para estándares de networking web corporativos.
