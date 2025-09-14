# Configuración de AWS S3 para el Detector de Phishing

## Variables de Entorno Requeridas

Asegúrate de configurar las siguientes variables en tu archivo `.env`:

```bash
# AWS S3 Configuration
AWS_REGION=us-east-1                    # Región de AWS donde está tu bucket
AWS_ACCESS_KEY_ID=tu-access-key-id      # Tu Access Key ID de AWS
AWS_SECRET_ACCESS_KEY=tu-secret-key     # Tu Secret Access Key de AWS
S3_BUCKET_NAME=tu-nombre-bucket         # Nombre de tu bucket de S3
```

## Configuración del Bucket de S3

1. **Crear un bucket en S3:**
   - Ve a la consola de AWS S3
   - Crea un nuevo bucket con un nombre único
   - Configura la región (recomendado: us-east-1)

2. **Configurar permisos:**
   - Si quieres que las imágenes sean públicas, configura el bucket como público
   - Si prefieres mantenerlo privado, usa las URLs firmadas que proporciona el servicio

3. **Estructura de archivos:**
   Las imágenes se guardarán en la siguiente estructura:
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

## Credenciales de AWS

### Opción 1: IAM User (Recomendado para desarrollo)
1. Crea un usuario IAM en la consola de AWS
2. Asigna la política `AmazonS3FullAccess` o crea una política personalizada con permisos mínimos:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Action": [
           "s3:PutObject",
           "s3:GetObject",
           "s3:DeleteObject"
         ],
         "Resource": "arn:aws:s3:::tu-nombre-bucket/*"
       }
     ]
   }
   ```
3. Genera Access Keys para el usuario
4. Configura las variables de entorno con las credenciales

### Opción 2: EC2 Instance Profile (Para producción en EC2)
Si tu aplicación se ejecuta en EC2, puedes usar un Instance Profile en lugar de credenciales hardcodeadas.

## Funcionalidades Implementadas

### 1. Subida de Imágenes
- Las imágenes se suben automáticamente a S3 después del análisis
- Se genera un nombre único para cada archivo (UUID + extensión original)
- Se mantiene la estructura de carpetas por usuario

### 2. Limpieza Automática
- Los archivos temporales locales se eliminan después de subirlos a S3
- Manejo de errores para limpiar archivos en caso de fallos

### 3. URLs de Acceso
- **URL Pública:** Para buckets públicos usando `S3Service.getPublicUrl(s3Key)`
- **URL Firmada:** Para buckets privados usando `S3Service.getSignedUrl(s3Key, expiresIn)`

## Uso del Servicio

```javascript
import S3Service from '../../../service/s3.service.js';

// Subir imagen
const s3Key = await S3Service.uploadImage(localFilePath, userId, originalFileName);

// Obtener URL pública
const publicUrl = S3Service.getPublicUrl(s3Key);

// Obtener URL firmada (válida por 1 hora)
const signedUrl = await S3Service.getSignedUrl(s3Key, 3600);

// Eliminar imagen
await S3Service.deleteImage(s3Key);
```

## Cambios en la Base de Datos

El campo `imagePath` en la tabla de PhishingRequests ahora almacena la key de S3 en lugar de la ruta local. Por ejemplo:
- Antes: `/uploads/abc123.jpg`
- Ahora: `user123/anti-phishing/uuid-abc123.jpg`

## Consideraciones de Seguridad

1. **Nunca hardcodees las credenciales** en el código
2. **Usa IAM roles** con permisos mínimos necesarios
3. **Considera encriptación** del lado del servidor (ya implementado con AES256)
4. **Configura CORS** en el bucket si necesitas acceso desde el frontend
5. **Implementa lifecycle policies** para eliminar archivos antiguos automáticamente

## Monitoreo y Logs

El servicio incluye logs detallados:
- ✅ Subida exitosa a S3
- 🗑️ Eliminación de archivos locales
- ❌ Errores en operaciones de S3
- ℹ️ Información sobre limpieza de archivos
