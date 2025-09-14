import dotenv from 'dotenv';
dotenv.config();

import { sequelize } from '../src/persistence/database/database.js';
import { DailyTips } from '../src/persistence/models/Dailytips/DailyTips.model.js';

const tipsData = [
  {
    title: "Usa un gestor de contraseñas",
    content: [
      {
        type: "paragraph",
        text: "Las contraseñas débiles o reutilizadas son una de las principales causas de violaciones de seguridad. Un gestor de contraseñas te permite generar contraseñas únicas y complejas para cada servicio, almacenarlas de forma segura y acceder a ellas fácilmente cuando las necesites.",
      },
      {
        type: "heading",
        text: "¿Por qué usar un gestor de contraseñas?",
      },
      {
        type: "paragraph",
        text: "La mayoría de las personas tienen decenas de cuentas online, desde redes sociales hasta banca y compras. Usar la misma contraseña en múltiples sitios es extremadamente peligroso: si un sitio sufre una filtración de datos, los atacantes probarán esas credenciales en otros servicios.",
      },
      {
        type: "list",
        items: [
          "Generar contraseñas aleatorias y complejas para cada servicio",
          "Almacenar todas tus contraseñas de forma segura y cifrada",
          "Acceder a tus contraseñas desde cualquier dispositivo",
          "Autocompletar formularios de inicio de sesión",
          "Identificar contraseñas débiles o reutilizadas",
        ],
      },
      {
        type: "heading",
        text: "Opciones recomendadas",
      },
      {
        type: "list",
        items: ["Bitwarden (código abierto y gratuito)", "1Password", "LastPass", "KeePassXC (offline)"],
      },
      {
        type: "tip",
        text: "Asegúrate de usar una contraseña maestra fuerte y única para tu gestor de contraseñas. Esta será la única contraseña que necesitarás recordar.",
      }
    ],
    category: "contraseñas",
    difficulty: "principiante",
    tags: ["contraseñas", "seguridad", "gestores"],
    imageUrl: null
  },
  {
    title: "Activa la autenticación de dos factores",
    content: [
      {
        type: "paragraph",
        text: "La autenticación de dos factores (2FA) añade una capa extra de seguridad a tus cuentas, incluso si tu contraseña es comprometida. Requiere un segundo factor de verificación además de tu contraseña.",
      },
      {
        type: "heading",
        text: "¿Cómo funciona?",
      },
      {
        type: "list",
        items: [
          "Código por SMS",
          "Aplicaciones autenticadoras (Google Authenticator, Authy)",
          "Claves de seguridad físicas (YubiKey)",
          "Notificaciones push"
        ],
      },
      {
        type: "tip",
        text: "Las aplicaciones autenticadoras son más seguras que los SMS, ya que no dependen de la red móvil.",
      }
    ],
    category: "autenticación",
    difficulty: "principiante",
    tags: ["2FA", "autenticación", "seguridad"],
    imageUrl: null
  },
  {
    title: "Actualiza regularmente tu software",
    content: [
      {
        type: "paragraph",
        text: "Las actualizaciones de software a menudo incluyen parches de seguridad para vulnerabilidades conocidas. Mantener tu software actualizado es una defensa fundamental contra ataques.",
      },
      {
        type: "heading",
        text: "Software crítico a actualizar",
      },
      {
        type: "list",
        items: [
          "Sistema operativo",
          "Navegadores web",
          "Antivirus",
          "Aplicaciones que manejan datos sensibles"
        ],
      }
    ],
    category: "mantenimiento",
    difficulty: "principiante",
    tags: ["actualizaciones", "mantenimiento", "seguridad"],
    imageUrl: null
  },
  {
    title: "Cuidado con los correos de phishing",
    content: [
      {
        type: "paragraph",
        text: "Los correos de phishing intentan engañarte para que reveles información personal o hagas clic en enlaces maliciosos. Verifica siempre el remitente y sospecha de los correos urgentes.",
      },
      {
        type: "heading",
        text: "Señales de alerta",
      },
      {
        type: "list",
        items: [
          "Errores ortográficos y gramaticales",
          "Solicitudes urgentes de información personal",
          "Enlaces sospechosos",
          "Remitentes desconocidos"
        ],
      }
    ],
    category: "phishing",
    difficulty: "intermedio",
    tags: ["phishing", "correos", "seguridad"],
    imageUrl: null
  },
  {
    title: "Cifra tus dispositivos",
    content: [
      {
        type: "paragraph",
        text: "El cifrado protege tu información en caso de pérdida o robo de tu dispositivo, haciéndola inaccesible para extraños sin la clave correcta.",
      },
      {
        type: "heading",
        text: "Tipos de cifrado",
      },
      {
        type: "list",
        items: [
          "Cifrado de disco completo",
          "Cifrado de archivos específicos",
          "Cifrado en tránsito",
          "Cifrado en reposo"
        ],
      }
    ],
    category: "privacidad",
    difficulty: "intermedio",
    tags: ["cifrado", "privacidad", "dispositivos"],
    imageUrl: null
  },
  {
    title: "Realiza copias de seguridad",
    content: [
      {
        type: "paragraph",
        text: "Las copias de seguridad regulares te protegen contra ransomware y fallos de hardware. Sigue la regla 3-2-1: 3 copias, en 2 medios diferentes, con 1 copia offsite.",
      },
      {
        type: "heading",
        text: "Estrategias de backup",
      },
      {
        type: "list",
        items: [
          "Backup automático en la nube",
          "Discos duros externos",
          "Servidores NAS",
          "Servicios de backup online"
        ],
      }
    ],
    category: "mantenimiento",
    difficulty: "intermedio",
    tags: ["backup", "copias", "seguridad"],
    imageUrl: null
  },
  {
    title: "Revisa los permisos de tus apps",
    content: [
      {
        type: "paragraph",
        text: "Muchas aplicaciones solicitan más permisos de los que necesitan. Revisa y limita estos permisos regularmente para proteger tu privacidad.",
      },
      {
        type: "heading",
        text: "Permisos comunes a revisar",
      },
      {
        type: "list",
        items: [
          "Acceso a cámara y micrófono",
          "Ubicación",
          "Contactos",
          "Almacenamiento",
          "Notificaciones"
        ],
      }
    ],
    category: "privacidad",
    difficulty: "principiante",
    tags: ["permisos", "aplicaciones", "privacidad"],
    imageUrl: null
  },
  {
    title: "Usa redes Wi-Fi públicas con precaución",
    content: [
      {
        type: "paragraph",
        text: "Las redes Wi-Fi públicas pueden ser peligrosas. Evita acceder a información sensible cuando estés conectado a estas redes o utiliza una VPN para proteger tu tráfico.",
      },
      {
        type: "heading",
        text: "Precauciones en Wi-Fi público",
      },
      {
        type: "list",
        items: [
          "Usar VPN",
          "Verificar el nombre exacto de la red",
          "Evitar transacciones bancarias",
          "Desactivar el auto-connect",
          "Usar datos móviles cuando sea posible"
        ],
      }
    ],
    category: "redes",
    difficulty: "intermedio",
    tags: ["wifi", "redes", "vpn", "seguridad"],
    imageUrl: null
  }
];

async function seedDailyTips() {
  try {
    console.log('🔄 Conectando a la base de datos...');
    await sequelize.authenticate();
    console.log('✅ Conexión establecida correctamente.');

    console.log('🔄 Sincronizando modelos...');
    await sequelize.sync({ force: false });
    console.log('✅ Modelos sincronizados.');

    console.log('🔄 Verificando tips existentes...');
    const existingTips = await DailyTips.count();

    if (existingTips > 0) {
      console.log(`⚠️  Ya existen ${existingTips} tips en la base de datos.`);
      console.log('🗑️  Eliminando tips existentes para evitar duplicados...');
      await DailyTips.destroy({ where: {} });
      console.log('✅ Tips existentes eliminados.');
    }

    console.log('🔄 Insertando tips...');
    const createdTips = [];

    for (let i = 0; i < tipsData.length; i++) {
      try {
        // Generar ID único para cada tip
        const tipWithId = {
          ...tipsData[i],
          id: `tip-${Date.now()}-${i + 1}`
        };

        const tip = await DailyTips.create(tipWithId);
        createdTips.push(tip);
        console.log(`  ✅ Tip ${i + 1}/${tipsData.length}: "${tip.title}"`);
      } catch (error) {
        console.error(`  ❌ Error en tip ${i + 1}: ${error.message}`);
      }
    }

    console.log(`✅ Se han insertado ${createdTips.length} tips exitosamente.`);

    // Mostrar algunos tips creados
    const allTips = await DailyTips.findAll({
      attributes: ['id', 'title', 'category', 'difficulty'],
      order: [['createdAt', 'DESC']],
      limit: 5
    });

    console.log('\n📋 Últimos tips creados:');
    allTips.forEach(tip => {
      console.log(`  • ${tip.title} (${tip.category}) - ${tip.difficulty}`);
    });

  } catch (error) {
    console.error('❌ Error al poblar la base de datos:', error);
  } finally {
    await sequelize.close();
    console.log('\n🔒 Conexión cerrada.');
  }
}

// Ejecutar el script
seedDailyTips();
