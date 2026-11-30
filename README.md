# Planta El Pollito Casero

- `disenador-planta.html`: diseñador de la planta. Es un único archivo que abre sin conexión y trae incorporados Three.js r147, las tipografías y el logo. Incluye:
  - Edición: poner, mover, girar y medir elementos.
  - Plano 2D por capas, con la planta alta en proyección.
  - Modelo 3D con corte sin techo, oficinas, flujos y cuatro vistas de cámara.
  - Fichas de cada sector, recorrido del proceso y modo presentación.
  - Lámina A3 en PNG y SVG, captura 3D y archivo del diseño en JSON.
  Arranca con `datos/ampliacion-de-planta-v5.json` (generado por `datos/generar-v5.py`).
- `index.html`: el mismo diseñador, listo para publicar como sitio estático (Vercel).
- `plano-ampliacion-original.html`: el anteproyecto original, sin cambios.
- `datos/`: los diseños enviados (v1, v3), las versiones ordenadas (v2, v4), los scripts que las generan, la lámina y capturas.
- `fuente-disenador/`: fuentes del diseñador. `build.py` arma el HTML final.
