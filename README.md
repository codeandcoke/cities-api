Cities API v3
==

API de ciudades con las siguientes funcionalidades:

- CRUD completo
  - GET /cities
  - GET /cities/:id
  - POST /cities
  - PUST /cities/:id
  - DELETE /cities/id
- Proyecto organizado por capas `route-controller-service`
- Está configurado para funcionar con una base de datos MariaDB que puede ser puesta en marcha con `docker compose -f docker-compose.dev.yaml up -d` (el script para crear la tabla e introducir algunos datos de pruebas se encuentra en `db/init.sql`)
- Control de errores: 404
- Gestión de ficheros de configuración
- Incluye ejemplos de tests unitarios
- Incluye la configuración de una GitHub action que ejecuta los test unitarios y lanza la colección de Postman incluida para probar el backend
- Viene con la colección de Postman que permite probar todos los endpoints implementados. La colección incluye scripts sencillos para validar la respuesta de algunas requests