// Fichas de auditoría de ITIL 4 e ISO/IEC 20000-1:2018 (texto sintetizado).
const FICHAS = [
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Sistema de valor del servicio (SVS)",
    "titulo": "Sistema de valor del servicio",
    "objetivo": "Comprobar que la organización convierte oportunidades y demanda en valor combinando principios, gobierno, cadena de valor, prácticas y mejora.",
    "evidencia": [
      "Modelo operativo o mapa del SVS",
      "Estructura de gobierno y comités",
      "Inventario de prácticas adoptadas y sus responsables"
    ],
    "prueba": "Indagación con la dirección y revisión documental; trazar una demanda real hasta el valor entregado.",
    "riesgo": "Prácticas aisladas en silos y valor que nadie puede demostrar al cliente.",
    "claves": [
      "Sistema de valor (SVS)"
    ],
    "alias": "svs valor gobierno oportunidad demanda",
    "falla": "Las prácticas funcionan aisladas, sin un modelo que las una",
    "consejo": "Pídele a la dirección que te muestre cómo una demanda real termina en valor; si no puede trazarlo, ahí está tu hallazgo."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Cadena de valor del servicio (6 actividades)",
    "titulo": "Cadena de valor del servicio",
    "objetivo": "Verificar que planificar, mejorar, involucrar, diseñar y hacer la transición, obtener/construir y entregar y dar soporte se articulan en flujos de valor.",
    "evidencia": [
      "Flujos de valor documentados",
      "Matriz actividad–práctica–responsable",
      "Métricas por flujo de valor"
    ],
    "prueba": "Seguir un caso real (p. ej. un servicio nuevo) por las seis actividades y confirmar qué prácticas intervienen.",
    "riesgo": "Cuellos de botella, actividades sin dueño y demoras al entregar valor.",
    "claves": [
      "Cadena de valor"
    ],
    "alias": "value chain planificar involucrar flujo de valor value stream",
    "falla": "Hay actividades de la cadena sin dueño o sin prácticas asociadas",
    "consejo": "Escoge un servicio y recórrelo de la demanda a la entrega; marca dónde se detiene o se repite el trabajo."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — 7 principios rectores",
    "titulo": "Siete principios rectores",
    "objetivo": "Confirmar que las decisiones y mejoras se guían por: enfocarse en el valor, empezar donde se está, avanzar iterativamente, colaborar, pensar holísticamente, mantenerlo simple y optimizar/automatizar.",
    "evidencia": [
      "Políticas o lineamientos que citen los principios",
      "Actas de decisiones con justificación",
      "Iniciativas recientes de mejora"
    ],
    "prueba": "Indagación y muestreo de 2 o 3 iniciativas para ver si aplicaron los principios.",
    "riesgo": "Decisiones incoherentes, proyectos “big bang” y automatización sin sentido.",
    "claves": [
      "Principios rectores"
    ],
    "alias": "guiding principles valor iterativo simple colaborar",
    "falla": "Las decisiones se toman sin criterios comunes ni mirando el valor",
    "consejo": "No pidas que recite los principios: pregunta por la última mejora y cómo se decidió."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — 4 dimensiones de la gestión de servicios",
    "titulo": "Cuatro dimensiones",
    "objetivo": "Asegurar que cada servicio se diseña y opera considerando organización y personas, información y tecnología, socios y proveedores, y flujos de valor y procesos.",
    "evidencia": [
      "Análisis de diseño del servicio por dimensión",
      "Roles y capacidades del equipo",
      "Contratos y mapa de procesos"
    ],
    "prueba": "Tomar un servicio y verificar documentalmente que las cuatro dimensiones están cubiertas.",
    "riesgo": "Visión parcial (solo tecnología) y fallas por dependencias no consideradas.",
    "claves": [
      "Cuatro dimensiones"
    ],
    "alias": "four dimensions personas tecnologia socios procesos",
    "falla": "El servicio se diseñó pensando solo en tecnología",
    "consejo": "Revisa un servicio con cuatro preguntas, una por dimensión; la dimensión vacía es tu observación."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Práctica: Mesa de servicios (Service desk)",
    "titulo": "Mesa de servicios",
    "objetivo": "Disponer de un punto único de contacto que capture la demanda de incidentes y solicitudes y la gestione con calidad.",
    "evidencia": [
      "Canales de atención y horarios",
      "Registros de interacciones",
      "Métricas de satisfacción, abandono y primer contacto"
    ],
    "prueba": "Observación de la mesa y contacto de prueba para verificar registro, clasificación y escalamiento.",
    "riesgo": "Usuarios sin atención, casos perdidos y mala percepción del servicio.",
    "claves": [
      "Mesa de servicios",
      "Incidentes",
      "Solicitudes"
    ],
    "alias": "service desk help desk soporte usuarios llamadas",
    "falla": "Los casos llegan por canales que nadie registra",
    "consejo": "Haz una llamada o correo de prueba y sigue el caso hasta el cierre; es la evidencia más convincente."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Práctica: Gestión de incidentes",
    "titulo": "Gestión de incidentes (ITIL 4)",
    "objetivo": "Minimizar el impacto de las interrupciones restableciendo la operación normal lo más pronto posible.",
    "evidencia": [
      "Modelos de incidentes y matriz impacto–urgencia",
      "Procedimiento de incidentes mayores",
      "Registros con tiempos de respuesta y resolución"
    ],
    "prueba": "Muestreo de tickets y recálculo de tiempos con la exportación de la herramienta (CAATs).",
    "riesgo": "Interrupciones prolongadas e incidentes sin registrar ni escalar.",
    "claves": [
      "Incidentes"
    ],
    "alias": "incident management ticket interrupcion prioridad escalamiento incidente mayor",
    "falla": "Incidentes sin priorizar ni escalar según su impacto",
    "consejo": "Pide la exportación completa de tickets, no solo los que te muestren, y recalcula los tiempos tú mismo."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Práctica: Gestión de problemas",
    "titulo": "Gestión de problemas (ITIL 4)",
    "objetivo": "Reducir la probabilidad e impacto de incidentes identificando causas raíz y gestionando errores conocidos y soluciones temporales.",
    "evidencia": [
      "Registro de problemas",
      "Análisis de causa raíz",
      "Base de errores conocidos y workarounds"
    ],
    "prueba": "Tomar incidentes recurrentes y comprobar que existe un problema abierto con análisis y seguimiento.",
    "riesgo": "Los mismos incidentes se repiten y el costo operativo no baja.",
    "claves": [
      "Problemas"
    ],
    "alias": "problem management causa raiz rca error conocido workaround",
    "falla": "Los incidentes se repiten y nadie busca la causa raíz",
    "consejo": "Toma los cinco incidentes más repetidos y verifica si existe un problema abierto para cada uno."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Práctica: Habilitación del cambio (Change enablement)",
    "titulo": "Habilitación del cambio",
    "objetivo": "Maximizar los cambios exitosos evaluando riesgos, autorizando y programando cada cambio (estándar, normal o de emergencia).",
    "evidencia": [
      "Política y modelos de cambio",
      "Solicitudes de cambio con evaluación y autorización",
      "Calendario de cambios y revisión posterior"
    ],
    "prueba": "Contrastar cambios detectados en logs o CMDB contra los autorizados para hallar cambios no registrados.",
    "riesgo": "Caídas por cambios no autorizados, sin pruebas o sin plan de retroceso.",
    "claves": [
      "Cambios"
    ],
    "alias": "change enablement rfc cab autoridad de cambios emergencia estandar normal",
    "falla": "Cambios en producción sin evaluación ni autorización",
    "consejo": "Compara los logs de despliegue con las solicitudes de cambio; lo que no cruza es un cambio no autorizado."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Práctica: Gestión de solicitudes de servicio",
    "titulo": "Gestión de solicitudes de servicio (ITIL 4)",
    "objetivo": "Atender solicitudes de usuarios (accesos, información, equipos) con flujos definidos, ágiles y autorizados.",
    "evidencia": [
      "Catálogo de solicitudes y modelos",
      "Flujos de aprobación",
      "Registros de cumplimiento y satisfacción"
    ],
    "prueba": "Muestrear solicitudes y verificar aprobación, tiempos y cierre.",
    "riesgo": "Entregas sin autorización (p. ej. accesos indebidos) y demoras.",
    "claves": [
      "Solicitudes"
    ],
    "alias": "service request management peticion acceso aprobacion",
    "falla": "Se entregan accesos o equipos sin aprobación del responsable",
    "consejo": "Empieza por las solicitudes de acceso privilegiado: son las de mayor riesgo."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Práctica: Gestión del nivel de servicio",
    "titulo": "Gestión del nivel de servicio (ITIL 4)",
    "objetivo": "Fijar objetivos claros y basados en el negocio y asegurar que el servicio se mida y se gestione frente a ellos.",
    "evidencia": [
      "Acuerdos de nivel de servicio (SLA)",
      "Informes de cumplimiento",
      "Actas de revisión con el cliente"
    ],
    "prueba": "Recalcular el cumplimiento del SLA desde los datos fuente de la herramienta.",
    "riesgo": "Compromisos incumplidos, penalidades e informes poco confiables.",
    "claves": [
      "SLA",
      "Informes de servicio"
    ],
    "alias": "service level management sla ola uc niveles de servicio",
    "falla": "Los SLA existen pero nadie mide su cumplimiento",
    "consejo": "Pide los datos fuente y calcula el cumplimiento tú; compáralo con el informe que presenta TI."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Práctica: Gestión de la configuración del servicio",
    "titulo": "Gestión de la configuración del servicio (ITIL 4)",
    "objetivo": "Mantener información fiable sobre los elementos de configuración y sus relaciones para apoyar decisiones.",
    "evidencia": [
      "CMDB o sistema de gestión de la configuración",
      "Líneas base",
      "Reportes de verificación de configuración"
    ],
    "prueba": "Muestrear elementos y compararlos con el entorno real (descubrimiento automático o inspección).",
    "riesgo": "Análisis de impacto errado y diagnósticos lentos.",
    "claves": [
      "Configuración (CMDB)",
      "Activos"
    ],
    "alias": "service configuration management cmdb ci elemento de configuracion",
    "falla": "La CMDB no refleja lo que realmente hay en producción",
    "consejo": "Elige 10 servidores reales y búscalos en la CMDB; luego haz el camino contrario."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Práctica: Monitoreo y gestión de eventos",
    "titulo": "Monitoreo y gestión de eventos",
    "objetivo": "Detectar y clasificar eventos (informativos, de advertencia y excepciones) para actuar antes de que impacten el servicio.",
    "evidencia": [
      "Herramientas y umbrales de monitoreo",
      "Reglas de correlación y alertas",
      "Registros de eventos y acciones"
    ],
    "prueba": "Revisar configuración de alertas y provocar un evento de prueba para verificar la respuesta.",
    "riesgo": "Fallas detectadas por el usuario y no por el equipo de TI.",
    "claves": [
      "Monitoreo y eventos"
    ],
    "alias": "monitoring event management alertas umbrales logs",
    "falla": "Las alertas no existen o nadie las atiende",
    "consejo": "Pregunta cuándo fue la última alerta y qué se hizo; si nadie recuerda, el monitoreo es decorativo."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Prácticas: Gestión de liberaciones y de despliegues",
    "titulo": "Gestión de liberaciones y despliegues",
    "objetivo": "Poner a disposición servicios nuevos o modificados (liberación) y mover componentes a los entornos reales (despliegue) de forma controlada.",
    "evidencia": [
      "Plan de liberación y criterios de aceptación",
      "Resultados de pruebas",
      "Registros de despliegue y retroceso"
    ],
    "prueba": "Seguir una liberación desde el plan hasta producción y validar aprobaciones y pruebas.",
    "riesgo": "Versiones defectuosas en producción y despliegues sin control.",
    "claves": [
      "Liberación y despliegue"
    ],
    "alias": "release management deployment management pase a produccion versiones",
    "falla": "Las versiones llegan a producción sin pruebas ni plan de retroceso",
    "consejo": "Sigue la última liberación: plan, pruebas, aprobación y registro del despliegue."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Práctica: Gestión del conocimiento",
    "titulo": "Gestión del conocimiento (ITIL 4)",
    "objetivo": "Mantener y mejorar el uso de la información y el conocimiento en toda la organización.",
    "evidencia": [
      "Base de conocimiento",
      "Procedimiento de creación y revisión de artículos",
      "Estadísticas de uso"
    ],
    "prueba": "Inspeccionar la base y comprobar que se usa y actualiza al resolver incidentes.",
    "riesgo": "Dependencia de personas clave y soluciones repetidas desde cero.",
    "claves": [
      "Conocimiento"
    ],
    "alias": "knowledge management base de conocimiento skms articulos",
    "falla": "La base de conocimiento está vacía o desactualizada",
    "consejo": "Revisa la fecha de los últimos artículos y si los técnicos los usan al resolver tickets."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Práctica: Mejora continua",
    "titulo": "Mejora continua (ITIL 4)",
    "objetivo": "Alinear prácticas y servicios con las necesidades cambiantes mediante mejoras sostenidas en todos los niveles.",
    "evidencia": [
      "Registro de mejoras continuas",
      "Evidencia del modelo de mejora (visión, situación actual, meta, acciones)",
      "Resultados medibles"
    ],
    "prueba": "Seguir una mejora desde su registro hasta los resultados obtenidos.",
    "riesgo": "Estancamiento y mejoras que no se priorizan ni se miden.",
    "claves": [
      "Mejora continua"
    ],
    "alias": "continual improvement register cir modelo de mejora",
    "falla": "Las ideas de mejora se pierden por no tener registro",
    "consejo": "Pide el registro de mejoras y elige una para rastrearla hasta su resultado."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Práctica: Gestión de proveedores",
    "titulo": "Gestión de proveedores (ITIL 4)",
    "objetivo": "Asegurar que los proveedores y su desempeño apoyan la entrega de productos y servicios de calidad.",
    "evidencia": [
      "Estrategia y lista de proveedores",
      "Contratos y acuerdos",
      "Evaluaciones de desempeño"
    ],
    "prueba": "Comparar los compromisos del proveedor con los SLA ofrecidos al cliente.",
    "riesgo": "Fallas de terceros que provocan incumplimientos propios.",
    "claves": [
      "Proveedores"
    ],
    "alias": "supplier management terceros contratos outsourcing",
    "falla": "Se contratan terceros sin medir su desempeño",
    "consejo": "Cruza el SLA del cliente con el del proveedor: no se puede prometer más de lo que te garantizan."
  },
  {
    "marco": "ITIL 4",
    "norma": "ITIL 4 — Práctica: Gestión de la seguridad de la información",
    "titulo": "Gestión de la seguridad de la información (ITIL 4)",
    "objetivo": "Proteger la información que necesita la organización (confidencialidad, integridad y disponibilidad).",
    "evidencia": [
      "Política de seguridad",
      "Evaluación de riesgos",
      "Registros de incidentes de seguridad y accesos"
    ],
    "prueba": "Revisar controles de acceso a las herramientas ITSM y el tratamiento de incidentes de seguridad.",
    "riesgo": "Fuga o alteración de información de los servicios.",
    "claves": [
      "Seguridad de la información"
    ],
    "alias": "information security management confidencialidad integridad disponibilidad",
    "falla": "Cualquier persona puede entrar a las herramientas de servicio",
    "consejo": "Revisa quién tiene rol de administrador en la herramienta de tickets y en la CMDB."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 4.1 y 4.2 (Contexto y partes interesadas)",
    "titulo": "Contexto de la organización y partes interesadas",
    "objetivo": "Asegurar que se identifican los factores internos y externos y los requisitos de clientes y demás partes interesadas que afectan el SGS.",
    "evidencia": [
      "Análisis de contexto (DOFA, PESTEL)",
      "Registro de partes interesadas y requisitos",
      "Actas de revisión periódica"
    ],
    "prueba": "Inspección documental e indagación sobre cómo se actualizan los requisitos.",
    "riesgo": "SGS desalineado del negocio e incumplimiento de requisitos contractuales o legales.",
    "claves": [
      "Contexto y partes interesadas"
    ],
    "alias": "4.1 4.2 stakeholders interesados clientes requisitos",
    "falla": "No se sabe qué esperan los clientes y demás partes interesadas",
    "consejo": "Pide el registro de partes interesadas y verifica que incluya los requisitos contractuales."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 4.3 y 4.4 (Alcance y SGS)",
    "titulo": "Alcance y sistema de gestión de servicios",
    "objetivo": "Definir los límites del SGS, los servicios incluidos y las exclusiones, y establecer los procesos y sus interacciones.",
    "evidencia": [
      "Declaración de alcance documentada",
      "Lista de servicios cubiertos y exclusiones justificadas",
      "Mapa de procesos del SGS"
    ],
    "prueba": "Contrastar el alcance con el catálogo de servicios y los contratos.",
    "riesgo": "Servicios críticos fuera del SGS o alcance ambiguo que afecta la certificación.",
    "claves": [
      "Alcance del SGS"
    ],
    "alias": "4.3 4.4 alcance sgs sms scope mapa de procesos certificacion",
    "falla": "El alcance es ambiguo o deja servicios críticos fuera",
    "consejo": "Compara el alcance con el catálogo de servicios y los contratos vigentes."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 5.1 (Liderazgo y compromiso)",
    "titulo": "Liderazgo y compromiso de la alta dirección",
    "objetivo": "Demostrar que la dirección respalda el SGS, asegura recursos, lo integra al negocio y promueve la mejora.",
    "evidencia": [
      "Actas de comité directivo",
      "Asignación presupuestal",
      "Comunicados de la dirección sobre el SGS"
    ],
    "prueba": "Entrevista a la alta dirección y revisión de las decisiones y recursos asignados.",
    "riesgo": "SGS sin respaldo, recursos insuficientes y baja adopción.",
    "claves": [
      "Liderazgo"
    ],
    "alias": "5.1 alta direccion compromiso gerencia",
    "falla": "La dirección no participa ni asigna recursos al SGS",
    "consejo": "Entrevista a la alta dirección y pide actas donde se trate el SGS."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 5.2 (Política de gestión de servicios)",
    "titulo": "Política de gestión de servicios",
    "objetivo": "Contar con una política adecuada al propósito de la organización, comunicada y que incluya el compromiso de cumplir requisitos y mejorar.",
    "evidencia": [
      "Política firmada y vigente",
      "Evidencia de divulgación",
      "Control de versiones"
    ],
    "prueba": "Inspección documental y sondeo a personal para verificar que la conocen.",
    "riesgo": "Sin dirección formal y personal que ignora sus compromisos.",
    "claves": [
      "Política del SGS",
      "Liderazgo"
    ],
    "alias": "5.2 politica policy",
    "falla": "No hay política o el personal no la conoce",
    "consejo": "Pregúntale a dos técnicos qué dice la política; sus respuestas valen más que el documento."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 5.3 (Roles, responsabilidades y autoridades)",
    "titulo": "Roles, responsabilidades y autoridades",
    "objetivo": "Asignar y comunicar quién responde por el SGS y por cada proceso, con la autoridad necesaria.",
    "evidencia": [
      "Organigrama",
      "Matriz RACI",
      "Designación del responsable del SGS y de dueños de proceso"
    ],
    "prueba": "Cruzar la RACI con la operación real mediante indagación.",
    "riesgo": "Procesos sin dueño, duplicidad de funciones y decisiones sin autoridad.",
    "claves": [
      "Roles y responsabilidades"
    ],
    "alias": "5.3 raci dueño de proceso funciones cargos",
    "falla": "Nadie sabe quién es dueño de cada proceso",
    "consejo": "Contrasta la matriz RACI con quién realmente aprueba y resuelve en la práctica."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 6.1 (Riesgos y oportunidades)",
    "titulo": "Acciones para abordar riesgos y oportunidades",
    "objetivo": "Identificar y tratar riesgos y oportunidades que puedan afectar el SGS y los servicios.",
    "evidencia": [
      "Matriz de riesgos del SGS",
      "Planes de tratamiento",
      "Criterios de valoración"
    ],
    "prueba": "Revisar la metodología, muestrear riesgos y verificar el seguimiento de los planes.",
    "riesgo": "Riesgos no previstos que interrumpen servicios.",
    "claves": [
      "Riesgos y oportunidades"
    ],
    "alias": "6.1 riesgos risk matriz tratamiento",
    "falla": "Los riesgos del servicio nunca se evaluaron",
    "consejo": "Verifica que cada riesgo tenga responsable, tratamiento y fecha de revisión."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 6.2 y 6.3 (Objetivos y planificación)",
    "titulo": "Objetivos de gestión de servicios y plan del SGS",
    "objetivo": "Establecer objetivos medibles coherentes con la política y un plan con recursos, responsables y plazos.",
    "evidencia": [
      "Objetivos con indicadores",
      "Plan de gestión de servicios",
      "Seguimiento del plan"
    ],
    "prueba": "Verificar que los objetivos son medibles y cotejar su cumplimiento con los indicadores.",
    "riesgo": "Metas no medibles y mejoras imposibles de demostrar.",
    "claves": [
      "Objetivos"
    ],
    "alias": "6.2 6.3 metas kpi indicadores plan",
    "falla": "Los objetivos son frases sin indicadores",
    "consejo": "Cada objetivo debe poder medirse: si no tiene número ni fecha, no es un objetivo."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 7.1 a 7.3 (Recursos, competencia y toma de conciencia)",
    "titulo": "Recursos, competencia y toma de conciencia",
    "objetivo": "Asegurar que el personal es competente y consciente de su aporte al SGS, con los recursos necesarios.",
    "evidencia": [
      "Perfiles de cargo",
      "Registros de formación y certificaciones (ITIL, ISO 20000)",
      "Evaluaciones de competencia"
    ],
    "prueba": "Muestrear expedientes del personal clave frente a los requisitos del rol.",
    "riesgo": "Personal sin formación adecuada y errores operativos.",
    "claves": [
      "Competencia"
    ],
    "alias": "7.1 7.2 7.3 recursos formacion capacitacion certificaciones personal",
    "falla": "Se asigna personal sin la formación requerida",
    "consejo": "Cruza los perfiles de cargo con los certificados reales de una muestra."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 7.5 (Información documentada)",
    "titulo": "Información documentada",
    "objetivo": "Controlar la creación, actualización y acceso a los documentos y registros que exige el SGS.",
    "evidencia": [
      "Listado maestro de documentos",
      "Control de versiones",
      "Registros requeridos por la norma"
    ],
    "prueba": "Inspección documental; muestrear registros y verificar vigencia y aprobación.",
    "riesgo": "Versiones obsoletas en uso y falta de evidencia en la auditoría.",
    "claves": [
      "Información documentada"
    ],
    "alias": "7.5 documentos registros procedimientos versiones",
    "falla": "Se trabaja con versiones obsoletas de los documentos",
    "consejo": "Pide un procedimiento al azar y verifica que sea la versión vigente y aprobada."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 7.6 (Conocimiento)",
    "titulo": "Conocimiento",
    "objetivo": "Mantener el conocimiento necesario para operar y soportar los servicios, disponible para quien lo necesite.",
    "evidencia": [
      "Base de conocimiento (errores conocidos, procedimientos)",
      "Registros de actualización"
    ],
    "prueba": "Inspeccionar la base y verificar su uso en la resolución de incidentes.",
    "riesgo": "Dependencia de personas clave y resoluciones lentas.",
    "claves": [
      "Conocimiento"
    ],
    "alias": "7.6 base de conocimiento know how",
    "falla": "El conocimiento está en la cabeza de pocas personas",
    "consejo": "Pregunta qué pasaría si se va la persona clave; la respuesta muestra la dependencia."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.2.4 (Gestión del catálogo de servicios)",
    "titulo": "Catálogo de servicios",
    "objetivo": "Mantener un catálogo con la información de los servicios, sus dependencias y su disponibilidad para las partes interesadas.",
    "evidencia": [
      "Catálogo vigente",
      "Definición de cada servicio (descripción, dependencias)",
      "Registros de actualización"
    ],
    "prueba": "Cotejar el catálogo con los servicios realmente operativos y los contratos.",
    "riesgo": "Servicios sin gestionar y expectativas erradas del cliente.",
    "claves": [
      "Catálogo de servicios"
    ],
    "alias": "8.2.4 catalogo service catalogue portafolio",
    "falla": "El catálogo no coincide con lo que realmente se presta",
    "consejo": "Compara el catálogo contra los servicios activos en la CMDB y los contratos."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.2.5 (Gestión de activos)",
    "titulo": "Gestión de activos",
    "objetivo": "Controlar durante su ciclo de vida los activos que se usan para prestar servicios, incluidas las licencias.",
    "evidencia": [
      "Inventario de activos",
      "Contratos y licencias",
      "Conciliaciones periódicas"
    ],
    "prueba": "Muestreo en doble vía (del inventario al activo y viceversa) y conciliación de licencias.",
    "riesgo": "Activos no controlados, incumplimiento de licencias y sobrecostos.",
    "claves": [
      "Activos"
    ],
    "alias": "8.2.5 asset management inventario licencias software hardware",
    "falla": "Hay activos o licencias que nadie controla",
    "consejo": "Haz el muestreo en ambos sentidos: del inventario al equipo y del equipo al inventario."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.2.6 (Gestión de la configuración)",
    "titulo": "Gestión de la configuración",
    "objetivo": "Registrar y mantener con exactitud la información de los elementos de configuración y sus relaciones.",
    "evidencia": [
      "CMDB",
      "Líneas base",
      "Registros de auditorías de configuración"
    ],
    "prueba": "Comparar una muestra de elementos de la CMDB con el entorno real (re-ejecución).",
    "riesgo": "Impacto de cambios mal evaluado y diagnósticos errados.",
    "claves": [
      "Configuración (CMDB)"
    ],
    "alias": "8.2.6 cmdb ci configuration line base",
    "falla": "La información de configuración es inexacta",
    "consejo": "Pide el informe de la última auditoría de configuración y verifica que se corrigió lo hallado."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.3.2 (Gestión de relaciones con el negocio)",
    "titulo": "Gestión de relaciones con el negocio",
    "objetivo": "Identificar clientes y usuarios, comunicarse con ellos, medir su satisfacción y gestionar quejas.",
    "evidencia": [
      "Registro de clientes e interesados",
      "Encuestas de satisfacción",
      "Registro de quejas y su cierre"
    ],
    "prueba": "Muestrear quejas y verificar su resolución; revisar acciones tomadas tras las encuestas.",
    "riesgo": "Insatisfacción no detectada y pérdida de clientes.",
    "claves": [
      "Relación con el negocio"
    ],
    "alias": "8.3.2 clientes satisfaccion quejas reclamos csat",
    "falla": "Las quejas de los clientes no se registran ni se cierran",
    "consejo": "Toma tres quejas y sigue su cierre; mira si hubo acciones para que no se repitan."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.3.3 (Gestión del nivel de servicio)",
    "titulo": "Gestión del nivel de servicio (SLA)",
    "objetivo": "Acordar, monitorear y reportar los niveles de servicio con el cliente.",
    "evidencia": [
      "SLA firmados",
      "Informes de cumplimiento",
      "Revisiones periódicas del acuerdo"
    ],
    "prueba": "Recalcular el cumplimiento con los datos fuente de la herramienta de tickets (CAATs).",
    "riesgo": "Compromisos incumplidos, penalidades y reportes manipulados.",
    "claves": [
      "SLA",
      "Informes de servicio"
    ],
    "alias": "8.3.3 acuerdo de nivel de servicio sla service level",
    "falla": "Se incumplen los acuerdos y no se informa al cliente",
    "consejo": "Recalcula el cumplimiento del último trimestre desde los tickets, sin usar el informe de TI."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.2.3 y 8.3.4 (Control de partes y gestión de proveedores)",
    "titulo": "Gestión de proveedores",
    "objetivo": "Asegurar que los proveedores externos e internos cumplen lo acordado; la organización sigue siendo responsable del servicio.",
    "evidencia": [
      "Contratos y acuerdos de soporte",
      "Lista de proveedores",
      "Revisiones de desempeño"
    ],
    "prueba": "Comparar los compromisos del proveedor con los SLA ofrecidos al cliente.",
    "riesgo": "Falla del proveedor que provoca incumplimiento del SLA.",
    "claves": [
      "Proveedores"
    ],
    "alias": "8.2.3 8.3.4 terceros contratos outsourcing supplier",
    "falla": "El proveedor falla y el servicio se cae sin respaldo",
    "consejo": "Verifica que el contrato respalde cada compromiso del SLA que se ofrece al cliente."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.4.1 (Presupuesto y contabilidad de servicios)",
    "titulo": "Presupuesto y contabilidad de servicios",
    "objetivo": "Presupuestar y contabilizar los costos de cada servicio y controlar las desviaciones.",
    "evidencia": [
      "Presupuesto por servicio",
      "Informe de costos reales vs presupuestados"
    ],
    "prueba": "Analizar desviaciones y trazar costos hasta el servicio.",
    "riesgo": "Costos sin control y precios mal calculados.",
    "claves": [
      "Presupuesto y costos"
    ],
    "alias": "8.4.1 costos presupuesto finanzas",
    "falla": "Nadie conoce cuánto cuesta cada servicio",
    "consejo": "Pide presupuesto vs real por servicio y pregunta por las desviaciones más grandes."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.4.2 (Gestión de la demanda)",
    "titulo": "Gestión de la demanda",
    "objetivo": "Entender y planificar la demanda actual y futura de los servicios.",
    "evidencia": [
      "Pronósticos de demanda",
      "Análisis de patrones de uso"
    ],
    "prueba": "Indagación y comparación del pronóstico contra lo real.",
    "riesgo": "Sobrecarga o sobredimensionamiento de los servicios.",
    "claves": [
      "Demanda"
    ],
    "alias": "8.4.2 demand pronostico uso",
    "falla": "La demanda crece y nadie la había previsto",
    "consejo": "Compara el último pronóstico de demanda con lo que realmente ocurrió."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.4.3 (Gestión de la capacidad)",
    "titulo": "Gestión de la capacidad",
    "objetivo": "Garantizar capacidad técnica, humana y de información suficiente para cumplir lo acordado.",
    "evidencia": [
      "Plan de capacidad",
      "Reportes de utilización (CPU, disco, red)",
      "Umbrales y alertas"
    ],
    "prueba": "Analizar tendencias de uso y verificar acciones ante umbrales superados.",
    "riesgo": "Degradación o caída del servicio por saturación.",
    "claves": [
      "Capacidad"
    ],
    "alias": "8.4.3 capacity cpu almacenamiento rendimiento",
    "falla": "Los recursos se saturan antes de que alguien reaccione",
    "consejo": "Revisa gráficas de uso de seis meses y busca qué se hizo cuando se superaron los umbrales."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.5.1 (Gestión del cambio)",
    "titulo": "Gestión del cambio",
    "objetivo": "Controlar el ciclo de vida de los cambios para minimizar su impacto en los servicios.",
    "evidencia": [
      "Política de cambios",
      "Solicitudes de cambio con evaluación, aprobación y pruebas",
      "Calendario y revisión posterior"
    ],
    "prueba": "Muestrear cambios del período y seguirlos hasta el cierre; buscar cambios no autorizados en logs.",
    "riesgo": "Interrupciones por cambios sin autorización, sin pruebas o sin retroceso.",
    "claves": [
      "Cambios"
    ],
    "alias": "8.5.1 rfc cab change management cambio emergencia",
    "falla": "Se hacen cambios sin evaluar riesgos ni probar",
    "consejo": "Muestrea cambios de emergencia: es donde más se saltan los controles."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.5.2 y 8.5.3 (Diseño, desarrollo y transición)",
    "titulo": "Diseño, desarrollo y transición de servicios",
    "objetivo": "Planificar, diseñar y pasar a producción servicios nuevos o modificados cumpliendo los requisitos.",
    "evidencia": [
      "Planes de diseño",
      "Criterios de aceptación y resultados de pruebas",
      "Aprobación de paso a producción"
    ],
    "prueba": "Rastrear un servicio nuevo desde el requisito hasta su paso a producción.",
    "riesgo": "Servicios en producción sin pruebas ni soporte.",
    "claves": [
      "Diseño y transición"
    ],
    "alias": "8.5.2 8.5.3 service design transition servicio nuevo",
    "falla": "Servicios nuevos pasan a producción sin pruebas ni soporte",
    "consejo": "Toma el último servicio nuevo y busca sus criterios de aceptación y su aprobación."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.6.1 (Gestión de incidentes)",
    "titulo": "Gestión de incidentes",
    "objetivo": "Restablecer el servicio lo antes posible registrando, priorizando, escalando y cerrando cada incidente.",
    "evidencia": [
      "Registros en la herramienta",
      "Criterios de priorización y categorización",
      "Tiempos de respuesta y resolución"
    ],
    "prueba": "Muestreo de tickets y recálculo de tiempos con la exportación (CAATs).",
    "riesgo": "Interrupciones prolongadas, incidentes sin registrar e incumplimiento de SLA.",
    "claves": [
      "Incidentes"
    ],
    "alias": "8.6.1 incident ticket interrupcion escalamiento",
    "falla": "Los incidentes se cierran sin solución real o sin registrar",
    "consejo": "Revisa tickets cerrados muy rápido o reabiertos: ahí aparecen los errores de registro."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.6.2 (Gestión de solicitudes de servicio)",
    "titulo": "Gestión de solicitudes de servicio",
    "objetivo": "Gestionar las solicitudes de los usuarios con procedimientos definidos y tiempos acordados.",
    "evidencia": [
      "Catálogo de solicitudes",
      "Flujos de aprobación",
      "Registros de cumplimiento"
    ],
    "prueba": "Muestrear solicitudes y verificar aprobación y tiempos.",
    "riesgo": "Accesos o entregas no autorizados y demoras.",
    "claves": [
      "Solicitudes"
    ],
    "alias": "8.6.2 service request peticion acceso",
    "falla": "Se atienden solicitudes sin autorización",
    "consejo": "Compara las solicitudes de acceso con las aprobaciones del responsable."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.6.3 (Gestión de problemas)",
    "titulo": "Gestión de problemas",
    "objetivo": "Identificar la causa raíz y reducir la recurrencia e impacto de los incidentes.",
    "evidencia": [
      "Registro de problemas",
      "Análisis de causa raíz",
      "Base de errores conocidos"
    ],
    "prueba": "Seleccionar incidentes recurrentes y verificar problema abierto con análisis y seguimiento.",
    "riesgo": "Incidentes repetitivos y costos recurrentes.",
    "claves": [
      "Problemas"
    ],
    "alias": "8.6.3 problem causa raiz rca error conocido",
    "falla": "Se corrigen los síntomas pero la causa sigue ahí",
    "consejo": "Pide el análisis de causa raíz de un problema mayor y verifica que la acción se ejecutó."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.7.1 (Gestión de la disponibilidad)",
    "titulo": "Gestión de la disponibilidad",
    "objetivo": "Cumplir los requisitos de disponibilidad acordados y actuar ante las caídas.",
    "evidencia": [
      "Plan de disponibilidad",
      "Informes de disponibilidad",
      "Análisis de indisponibilidades"
    ],
    "prueba": "Recalcular la disponibilidad reportada con los logs de monitoreo.",
    "riesgo": "Servicios por debajo de lo acordado y reportes inexactos.",
    "claves": [
      "Disponibilidad"
    ],
    "alias": "8.7.1 availability uptime caidas",
    "falla": "La disponibilidad reportada no coincide con la real",
    "consejo": "Calcula la disponibilidad con los logs de monitoreo, no con el informe resumido."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.7.2 (Gestión de la continuidad del servicio)",
    "titulo": "Gestión de la continuidad del servicio",
    "objetivo": "Asegurar que los servicios se pueden restablecer según lo acordado ante eventos graves.",
    "evidencia": [
      "Plan de continuidad del servicio",
      "Resultados de pruebas de recuperación",
      "Valores RTO/RPO acordados"
    ],
    "prueba": "Revisar la última prueba u observar un ejercicio y contrastar tiempos con los acuerdos.",
    "riesgo": "Parada prolongada e incumplimiento de compromisos.",
    "claves": [
      "Continuidad"
    ],
    "alias": "8.7.2 continuity bcp drp rto rpo recuperacion desastre",
    "falla": "El plan de continuidad existe pero nunca se probó",
    "consejo": "Pide el acta de la última prueba y compara los tiempos con los RTO acordados."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 8.7.3 (Gestión de la seguridad de la información)",
    "titulo": "Gestión de la seguridad de la información",
    "objetivo": "Proteger la información de los servicios con política y controles alineados al riesgo (se complementa con ISO/IEC 27001).",
    "evidencia": [
      "Política de seguridad",
      "Evaluación de riesgos",
      "Registros de accesos e incidentes de seguridad"
    ],
    "prueba": "Verificar controles de acceso en las herramientas ITSM y el tratamiento de incidentes de seguridad.",
    "riesgo": "Fuga, alteración o pérdida de información de los servicios.",
    "claves": [
      "Seguridad de la información"
    ],
    "alias": "8.7.3 27001 seguridad confidencialidad accesos",
    "falla": "La información de los servicios queda expuesta",
    "consejo": "Verifica los accesos a las herramientas ITSM y cómo se tratan los incidentes de seguridad."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 9.1 y 9.4 (Medición y reportes de servicio)",
    "titulo": "Monitoreo, medición y reportes de servicio",
    "objetivo": "Medir el desempeño del SGS y de los servicios y reportarlo a quien debe tomar decisiones.",
    "evidencia": [
      "Indicadores definidos y sus resultados",
      "Informes de servicio periódicos",
      "Metodología de cálculo"
    ],
    "prueba": "Re-ejecutar el cálculo de una muestra de indicadores desde los datos fuente.",
    "riesgo": "Decisiones basadas en datos erróneos.",
    "claves": [
      "Informes de servicio",
      "Objetivos"
    ],
    "alias": "9.1 9.4 kpi reportes informes indicadores medicion",
    "falla": "Los indicadores se reportan sin forma de verificarlos",
    "consejo": "Re-ejecuta el cálculo de dos indicadores clave desde los datos fuente."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 9.2 (Auditoría interna)",
    "titulo": "Auditoría interna",
    "objetivo": "Verificar a intervalos planificados que el SGS cumple los requisitos propios y los de la norma y está implementado.",
    "evidencia": [
      "Programa de auditoría",
      "Informes de auditoría",
      "Registro de hallazgos y su cierre"
    ],
    "prueba": "Revisar cobertura del programa, independencia del auditor y seguimiento de hallazgos.",
    "riesgo": "Incumplimientos sin detectar y pérdida de la certificación.",
    "claves": [
      "Auditoría interna"
    ],
    "alias": "9.2 audit auditor hallazgos programa",
    "falla": "La auditoría interna no se hace o la hace quien opera el proceso",
    "consejo": "Verifica la independencia del auditor y que los hallazgos anteriores se cerraron."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 9.3 (Revisión por la dirección)",
    "titulo": "Revisión por la dirección",
    "objetivo": "Revisar a intervalos planificados que el SGS sigue siendo adecuado, conveniente y eficaz.",
    "evidencia": [
      "Actas con las entradas exigidas (auditorías, desempeño, satisfacción, riesgos)",
      "Decisiones y acciones"
    ],
    "prueba": "Verificar que las actas incluyen las entradas requeridas y que las decisiones tienen seguimiento.",
    "riesgo": "Dirección sin visibilidad y acciones que nadie ejecuta.",
    "claves": [
      "Revisión por la dirección"
    ],
    "alias": "9.3 management review comite acta",
    "falla": "La dirección revisa el SGS sin los datos que necesita",
    "consejo": "Compara el acta con la lista de entradas que exige la norma."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 10.1 (No conformidades y acciones correctivas)",
    "titulo": "No conformidades y acciones correctivas",
    "objetivo": "Corregir las no conformidades, eliminar sus causas y comprobar que la acción fue eficaz.",
    "evidencia": [
      "Registro de no conformidades",
      "Análisis de causas",
      "Verificación de eficacia"
    ],
    "prueba": "Seguir una muestra de no conformidades hasta el cierre y comprobar su eficacia.",
    "riesgo": "Reincidencia de fallas y hallazgos abiertos indefinidamente.",
    "claves": [
      "No conformidades"
    ],
    "alias": "10.1 hallazgo accion correctiva nc",
    "falla": "Los hallazgos se quedan abiertos y se repiten",
    "consejo": "Revisa la antigüedad de las no conformidades abiertas y si se verificó la eficacia de las acciones."
  },
  {
    "marco": "ISO/IEC 20000-1",
    "norma": "ISO/IEC 20000-1:2018 — Cláusula 10.2 (Mejora continua)",
    "titulo": "Mejora continua",
    "objetivo": "Mejorar de forma continua la conveniencia, adecuación y eficacia del SGS y los servicios.",
    "evidencia": [
      "Criterios de evaluación y priorización de oportunidades",
      "Registro de mejoras",
      "Resultados medibles"
    ],
    "prueba": "Rastrear una mejora desde su registro hasta sus resultados.",
    "riesgo": "Estancamiento del SGS.",
    "claves": [
      "Mejora continua"
    ],
    "alias": "10.2 continual improvement pdca mejora",
    "falla": "No hay un camino para mejorar los servicios",
    "consejo": "Busca una mejora con resultado medible; si no hay ninguna, el ciclo está roto."
  }
];

// Palabras clave que flotan en la pantalla (39)
const CLAVES = [
  "Sistema de valor (SVS)",
  "Cadena de valor",
  "Principios rectores",
  "Cuatro dimensiones",
  "Mesa de servicios",
  "Monitoreo y eventos",
  "Liberación y despliegue",
  "Conocimiento",
  "Contexto y partes interesadas",
  "Alcance del SGS",
  "Liderazgo",
  "Política del SGS",
  "Roles y responsabilidades",
  "Riesgos y oportunidades",
  "Objetivos",
  "Competencia",
  "Información documentada",
  "Catálogo de servicios",
  "Activos",
  "Configuración (CMDB)",
  "Relación con el negocio",
  "SLA",
  "Proveedores",
  "Presupuesto y costos",
  "Demanda",
  "Capacidad",
  "Cambios",
  "Diseño y transición",
  "Incidentes",
  "Solicitudes",
  "Problemas",
  "Disponibilidad",
  "Continuidad",
  "Seguridad de la información",
  "Informes de servicio",
  "Auditoría interna",
  "Revisión por la dirección",
  "No conformidades",
  "Mejora continua"
];
