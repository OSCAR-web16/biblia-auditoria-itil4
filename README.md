# Biblia de Auditoría de Sistemas — ITIL 4 e ISO/IEC 20000-1

Aplicación web de consulta rápida para el auditor (Auditoría de Sistemas, Grupo __).
Un asistente experto responde a cada búsqueda con la falla típica, su consecuencia y un consejo,
y despliega la ficha completa (norma/numeral, objetivo de control, evidencia esperada, prueba
recomendada y riesgo asociado). Las fichas permanecen ocultas hasta que se busca algo.

## Cómo ejecutarla

Requiere Python 3. No hay que instalar librerías.

```bash
python app.py
```

Se abre sola en el navegador (por defecto en http://127.0.0.1:8000).
Para detenerla: `Ctrl + C` en la consola.

También funciona abriendo `index.html` directamente en el navegador.

## Estructura

```
biblia-auditoria/
├── app.py          servidor local
├── index.html      página principal
├── css/style.css   estilos
└── js/
    ├── datos.js    fichas (49) y palabras clave (39)
    └── app.js      asistente, buscador y palabras flotantes
```

## Integrantes

- Oscar Hernández Cabrera
- Gabriel Rojas García
- José García Caleño
- Héctor Andrés Rodríguez Sierra
- Luis Miguel Betin Hernández
- Juan David Manjarrez De La Hoz
- Ricardo Alvarado Sánchez
- Randy Jesús Romero
