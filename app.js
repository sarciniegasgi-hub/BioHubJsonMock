const express = require('express');
const app = express();

const PORT = 3000;

// JSON de auditoría (tu archivo)
const auditoria = {
  "auditoria_registro": {
    "metadatos_auditoria": {
      "id_registro": "BIO-001",
      "version_actual": 1,
      "total_versiones": 1,
      "fecha_primera_creacion": "2026-04-15",
      "fecha_ultima_modificacion": "2026-04-15",
      "usuario_creador": "investigador1",
      "usuario_ultima_modificacion": "investigador1"
    },
    "historial_cambios": [
      {
        "id_cambio": "CAM-001",
        "version": 1,
        "tipo_cambio": "CREACION",
        "descripcion_cambio": "Registro inicial del hallazgo",
        "campo_modificado": "N/A",
        "valor_anterior": "N/A",
        "valor_nuevo": "Registro creado",
        "motivo": "Nuevo hallazgo",
        "usuario": {
          "id_usuario": "USR-01",
          "nombre": "Juan Pérez",
          "rol": "Investigador",
          "institucion": "BioHub"
        },
        "fecha_hora": "2026-04-15T10:00:00",
        "ip_origen": "192.168.1.1",
        "requirio_aprobacion": false,
        "estado_aprobacion": "APROBADO"
      }
    ],
    "flujo_aprobacion": {
      "estado_actual": "APROBADO",
      "etapas": []
    },
    "clasificacion_sensibilidad": {
      "nivel": "MEDIO",
      "razon": "Datos de biodiversidad no sensibles",
      "campos_restringidos": [],
      "roles_autorizados_ver_todo": ["Investigador", "Administrador"],
      "fecha_clasificacion": "2026-04-15",
      "clasificado_por": "Sistema"
    },
    "integridad": {
      "hash_version_actual": "abc123",
      "firma_digital": "firma-demo",
      "verificado": true,
      "fecha_verificacion": "2026-04-15"
    }
  }
};

// Endpoint principal
app.get('/', (req, res) => {
  res.json({ message: 'BioHub Audit Microservice running' });
});

// Endpoint de auditoría
app.get('/api/auditoria', (req, res) => {
  res.json(auditoria);
});

// Endpoint por ID (te suma MUCHOS puntos)
app.get('/api/auditoria/:id', (req, res) => {
  const { id } = req.params;

  if (id === auditoria.auditoria_registro.metadatos_auditoria.id_registro) {
    return res.json(auditoria);
  }

  res.status(404).json({ message: 'Registro no encontrado' });
});

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});