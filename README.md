# CV Personal - Angel Nayib Espinoza Ibañez

## Práctica Final - Docker Compose

### Estructura del Proyecto

```
proyecto/
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── src/
│       ├── index.js
│       └── App.js
├── backend/
│   ├── Dockerfile
│   ├── server.js
│   └── package.json
├── database/
│   └── init.sql
└── docker-compose.yml
```

---

## 1. Construcción de Imágenes

Reemplaza `angelespinoza98` con tu usuario de Docker Hub en todos los comandos.

### Backend

```bash
cd backend
docker build -t angelespinoza98/espinoza-backend:v1 .
```

### Frontend

```bash
cd frontend
docker build -t angelespinoza98/espinoza-frontend:v1 .
```

---

## 2. Publicación en Docker Hub

```bash
docker login

docker push angelespinoza98/espinoza-backend:v1
docker push angelespinoza98/espinoza-frontend:v1
```

---

## 3. Configurar docker-compose.yml

Edita `docker-compose.yml` y reemplaza `angelespinoza98_DOCKERHUB` con tu usuario real de Docker Hub:

```yaml
backend:
  image: angelespinoza98/espinoza-backend:v1

frontend:
  image: angelespinoza98/espinoza-frontend:v1
```

---

## 4. Ejecución

```bash
docker compose up -d
```

---

## 5. Verificación

Abrir en el navegador:

```
http://localhost:3000
```

Verificar el endpoint del backend:

```
http://localhost:4000/cv
```

---

## Imágenes en Docker Hub

- `angelespinoza98/espinoza-frontend:v1`
- `angelespinoza98/espinoza-backend:v1`

## Comando de inicio

```bash
docker compose up -d
```
