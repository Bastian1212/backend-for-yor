# Detector de Phishing con S3

## Descripción

Este módulo analiza imágenes para detectar intentos de phishing utilizando IA y almacena las imágenes en Amazon S3 con una estructura organizada por usuario.

## Estructura de Archivos en S3

```
tu-bucket/
├── {userId1}/
│   └── anti-phishing/
│       ├── uuid1.jpg
│       ├── uuid2.png
│       └── ...
├── {userId2}/
│   └── anti-phishing/
│       ├── uuid3.jpg
│       └── ...
```

## Endpoints

### POST `/analyze`
Analiza una imagen para detectar phishing.

**Headers:**
- `Authorization: Bearer {token}`
- `Content-Type: multipart/form-data`

**Body:**
- `image`: Archivo de imagen (jpg, png, gif, etc.)

**Response:**
```json
{
  "status": "success",
  "data": {
    "resultado": {
      "prediction": "phishing|legitimate",
      "confidence": 0.95,
      "details": "..."
    },
    "usedCount": 3,
    "canAnalyze": true,
    "s3Key": "user123/anti-phishing/uuid-abc123.jpg"
  }
}
```

### GET `/analyze/history`
Obtiene el historial de análisis del usuario.

**Headers:**
- `Authorization: Bearer {token}`

**Query Parameters:**
- `limit`: Número máximo de resultados (default: 10)
- `offset`: Offset para paginación (default: 0)

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "id": "uuid",
      "userId": "user123",
      "imagePath": "user123/anti-phishing/uuid-abc123.jpg",
      "aiResponse": {
        "prediction": "phishing",
        "confidence": 0.95
      },
      "requestedAt": "2024-01-01T12:00:00Z",
      "imageUrl": "https://bucket.s3.region.amazonaws.com/user123/anti-phishing/uuid-abc123.jpg",
      "signedUrl": "https://bucket.s3.region.amazonaws.com/user123/anti-phishing/uuid-abc123.jpg?X-Amz-Algorithm=..."
    }
  ]
}
```

## Límites

- **5 análisis por día por usuario**
- **Archivos soportados:** jpg, jpeg, png, gif, webp, svg, bmp, tiff
- **Tamaño máximo:** Depende de la configuración de multer

## Características

1. **Almacenamiento en S3:** Las imágenes se guardan automáticamente en S3
2. **Estructura organizada:** Cada usuario tiene su propia carpeta
3. **Limpieza automática:** Los archivos temporales se eliminan
4. **URLs de acceso:** Soporte para URLs públicas y firmadas
5. **Control de límites:** Máximo 5 análisis por día por usuario
6. **Historial:** Acceso al historial de análisis del usuario

## Configuración Requerida

Ver el archivo `docs/S3_SETUP.md` para la configuración completa de AWS S3.

### Variables de Entorno Mínimas

```bash
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=tu-access-key
AWS_SECRET_ACCESS_KEY=tu-secret-key
S3_BUCKET_NAME=tu-bucket
```
