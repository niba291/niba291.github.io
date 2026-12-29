import type { Experience } from "@/types";

export const experience: Experience[] = [
    {
        title           : "SOFTWARE ENGINEER | 2026 ENERO - ACTUALIDAD",
        description     : [
            "• Lideré, junto a otro desarrollador, el desarrollo punta a punta de una solución de monitoreo agroambiental para un gremio agrícola: definí la arquitectura e integré software, base de datos y microcontroladores.",
            "• Desarrollé un dashboard web (Python, Next.js, React, PostgreSQL) que monitorea en tiempo real una red de sensores en producción (pH, estado de riego por sector y clima).",
            "• Desplegué la plataforma en AWS (S3, Lambda) para el alojamiento y la ejecución de sus componentes.",
            "• Implementé un chatbot con IA y arquitectura RAG que responde consultas sobre fauna y ecosistemas de la zona, a partir de un documento técnico elaborado por el gremio.",
            "• Desarrollé la vitrina digital de AGREJUR, donde múltiples distribuidores locales publican y venden sus productos.",
        ],
        company         : "CC SOLUCIONES",
        tags            : ["PYTHON", "NEXT.JS", "REACT", "POSTGRESQL", "AWS", "INTELIGENCIA ARTIFICIAL", "LAMBDA"]
    },
    {
        title           : "SOFTWARE ENGINEER | 2025 OCTUBRE - 2025 DICIEMBRE",
        description     : [
            "• Implementé y puse en producción un microservicio con IA que procesa documentos de RR. HH. para calcular notas de desempeño y generar reportes en PDF, automatizando el análisis de evaluaciones dentro de la plataforma principal.",
            "• Diseñé un pipeline para dockerizar microservicios en Node.js/Express y desplegarlos en AWS; dejé 2 microservicios adicionales en desarrollo, con su documentación.",
            "• Reduje de varios minutos a unos 30 segundos la descarga de un reporte de gran volumen y luego lo automaticé con envío por correo mediante una tarea cron.",
        ],
        company         : "HCMFRONT",
        tags            : ["NODE.JS", "EXPRESS", "DOCKER", "AWS", "MICROSERVICIOS", "INTELIGENCIA ARTIFICIAL"]
    },
    {
        title           : "FULL STACK | 2024 JULIO - 2025 SEPTIEMBRE",
        description     : [
            "• Desarrollé aplicaciones web para múltiples clientes utilizando Next.js y Tailwind CSS, implementando funcionalidades personalizadas, gestión de estado y control de acceso.",
            "• Resolví timeouts en el módulo de facturación de un cliente con alto volumen de datos mediante paginación de consultas, y modularicé vistas con Twig y componentes Symfony 2.8.",
            "• Implementé microservicios con Docker y principios SOLID, conectados a un controlador en Symfony para mejorar la modularidad y escalabilidad.",
            "• Desarrollé un bot en Node.js que descarga automáticamente los CAF desde el SII, evitando que los clientes tuvieran que abrir soporte por falta de folios.",
            "• Integré la API de Jira con una tarea cron que detecta certificados digitales por vencer y genera tickets de soporte automáticos.",
        ],
        company         : "POLITE SPA",
        tags            : ["NEXT.JS", "TAILWIND CSS", "NODE.JS", "PHP", "SYMFONY", "DOCKER", "JIRA"]
    },
    {
        title           : "FULL STACK | 2024 FEBRERO - 2024 MAYO",
        description     : [
            "• Desarrollé nuevos módulos para el sistema de facturación electrónica, incorporando campos en la factura reflejados en XML y PDF, y adapté los XML para su envío al SII.",
            "• Creé una API de carga masiva de facturas desde Excel hacia el libro de cuentas, con monitoreo de errores mediante Sentry.",
            "• Reestructuré la base de datos para soportar los nuevos módulos y optimizar el sistema de facturación.",
        ],
        company         : "WEBFACTURA SPA",
        tags            : ["PHP", "SYMFONY", "TWIG", "SENTRY"]
    },
    {
        title           : "FULL STACK | 2023 MARZO - 2024 FEBRERO",
        description     : [
            "• Desarrollé una API de facturación electrónica con firma de XML (PFX), envío automático al SII e integración con casilla de correo para procesar documentos, con capacidad de 10.000 facturas en el plan básico.",
            "• Construí un punto de venta full stack con interfaz dinámica controlada por JSON (React) y microservicios en Python y Node.js para facturación e inventario, con MongoDB y MySQL.",
            "• Creé una API de sincronización con Google Sheets utilizada por casi la mitad de los clientes.",
            "• Apoyé el liderazgo del equipo, facilitando la incorporación de nuevas tecnologías y asumiendo responsabilidades en su implementación.",
        ],
        company         : "ACHL SPA",
        tags            : ["PYTHON", "NODE.JS", "REACT", "PHP", "LARAVEL", "MONGODB", "MYSQL"]
    },
    {
        title           : "FULL STACK | 2022 ABRIL - 2023 MARZO",
        description     : [
            "• Reestructuré una aplicación GPS en CodeIgniter para usuarios individuales, usada por múltiples clientes, incluyendo flotas de camiones.",
            "• Desarrollé una API de WhatsApp y notificaciones push por geocercas con Firebase, y configuré redes con Mikrotik (VLANs y máscaras de red).",
        ],
        company         : "TIC NETWORKS AND SECURITY LTDA",
        tags            : ["CODEIGNITER", "PHP", "WHATSAPP", "FIREBASE", "MIKROTIK"]
    },
    {
        title           : "FULL STACK | 2021 MAYO - 2022 MARZO",
        description     : [
            "• Automaticé con C# y Selenium la extracción de boletas electrónicas desde una API con autenticación JWT, completando el proceso en unos 30 segundos.",
            "• Mantuve el sistema administrativo (notas de venta, boletas de honorarios) y la emisión de boletas y facturas electrónicas con codificación XML.",
        ],
        company         : "CONTALINE S.A",
        tags            : ["C#", "SELENIUM", "ASP", "BOOTSTRAP", ".NET"]
    }
];
