# IAs crean una página web

Este es un experimento en el que varias inteligencias artificiales hacen una página web
acerca del mundial de fútbol. Siéntete libre de utilizar el código de la forma que quieras.

## LISTA DE IAS USADAS
- ChatGPT GPT-5.5 (No Codex, Esfuerzo: Medio)
- Claude Sonnet 4.6 (No Claude Code, Esfuerzo: Alto)
- DeepSeek-V4
- Gemini 3.1 Pro (No AI Studio, Esfuerzo: Estándar)
- GitHub Copilot Agent (MAI-Code-1-Flash)
- Kimi K2.6 Agent

Todas las respuestas fueron generadas en las páginas web oficiales de cada uno de los proveedores
de los modelos de inteligencia artificial.

Como podemos observar, la mayor parte de los modelos realizó páginas web estáticas, sin embargo, Gemini
y Kimi realizaron un proyecto de React, aunque sólo Kimi proporcionó una estructura para el proyecto.

Para los proyectos de Gemini y Kimi, pueden ser ejecutados con `npm run dev`, sin embargo, tener
instalado Nodejs en el sistema es fundamental para ejecutar estos programas.

## PROMPT
El prompt utilizado para todas las IAS fue:
```text
Crea una página web que sirva como una herramienta para disfrutar del mundial de fútbol de este año. 
Debe contar con el itinerario de los partidos, en dónde se llevarán a cabo, información con los 
horarios por países, información de las selecciones y dónde poder verlo. El diseño debe estar 
inspirado en el logo del mundial, utilizando los colores de los 3 países en donde se llevará a cabo.
```

## RESULTADOS
Podemos notar que pocas veces fue relevante el nivel de esfuerzo seleccionado para cada modelo, pues
muchos de los mejores resultados fueron realizados por modelos a los que no se les especificó un 
nivel alto de esfuerzo.

### Ranking
Este es el ranking según resultados de cada una en mi opinión:
1. Kimi
2. Claude
3. DeepSeek
4. GitHub Copilot
5. ChatGPT
6. Gemini

### Puntos a resaltar
Kimi:
Fue el único que implementó animaciones en la página, además de crear el mejor resultado visualmente.

Claude:
El único que, a pesar de no haber desarrollado un proyecto de react complejo, logró un muy buen resultado
usando un solo archivo estático.

DeepSeek:
Uno de los pocos en usar pestañas. También obtuvo un resultado decente en estilos.

Gemini:
También utilizó pestañas, pero no obtuvo un buen resultado en los estilos de la página.

GitHub Copilot:
Obtuvo un mejor resultado que Gemini, sin embargo, no alcanzó una calidad aceptable.

ChatGPT:
Obtuvo un resultado decente, sin embargo, no alcanzó la calidad de su competencia.

## LICENCIA
Este código no está bajo licencia, pues fue generado 100% por inteligencia artificial y no fue manipulado
por personas. Úsalo de la forma que desees.