export const LEGAL_VERSIONS = {
  terminos: 'v2.0-2026-11',
  privacidad: 'v2.0-2026-11',
  cookies: 'v1.0-2026-11',
  reembolso: 'v1.0-2026-11',
};

export const LEGAL_ROUTES = {
  terminos: '/terminos',
  privacidad: '/privacidad',
  cookies: '/cookies',
  reembolso: '/reembolsos',
};

export const getLegalDocuments = (config = {}) => {
  const spaName = config?.spaName || 'Andrea Cardona SPA';
  const address = config?.address || 'Carrera 9 # 10-25, Chinchiná, Caldas, Colombia';
  const phone = config?.phone || '+57 315 521 7625';
  const email = config?.email || 'andrea.cardona.mar@outlook.com';
  const nit = config?.nit || null;
  const nitText = nit ? `identificado con NIT ${nit}, ` : '';

  return {
    terminos: {
      id: 'terminos',
      route: LEGAL_ROUTES.terminos,
      version: LEGAL_VERSIONS.terminos,
      title: 'Términos y Condiciones de Uso, Reservas y Compras',
      subtitle: 'Ley 527 de 1999 · Ley 1480 de 2011 (Estatuto del Consumidor)',
      updatedAt: 'Noviembre de 2026',
      intro: `El presente documento regula el acceso y uso de la plataforma web oficial de ${spaName} (${nitText}con sede en ${address}, teléfono ${phone} y correo ${email}). Al marcar la casilla de aceptación o realizar una reserva, pedido o preinscripción, el usuario acepta de forma libre y expresa estas condiciones conforme a la Ley 527 de 1999 (Comercio Electrónico) y la Ley 1480 de 2011 de la República de Colombia.`,
      sections: [
        {
          heading: '1. Objeto y Ámbito de Aplicación',
          items: [
            'La plataforma permite consultar el catálogo de tratamientos estéticos, productos de cuidado personal y programas de formación (Academia), así como agendar citas, solicitar pedidos y registrar solicitudes de inscripción.',
            'Todos los precios publicados están expresados en pesos colombianos (COP) e incluyen la información clara antes de finalizar cualquier solicitud.',
          ],
        },
        {
          heading: '2. Reservas de Citas y Prestación de Servicios',
          items: [
            'Las citas agendadas están sujetas a disponibilidad real del horario seleccionado y confirmación del comprobante cuando el usuario elige pago anticipado por Nequi.',
            'Se recomienda presentarse con al menos 5 minutos de antelación. Retrasos superiores a 15 minutos pueden requerir ajuste o reprogramación para no afectar la agenda de otros clientes.',
            'Reprogramaciones o cancelaciones deben solicitarse con mínimo 24 horas de anticipación a través de nuestros canales oficiales de contacto.',
            'Los tratamientos faciales, corporales y estéticos son de carácter cosmético y de bienestar; sus resultados pueden variar según la fisiología, tipo de piel y adherencia a las recomendaciones posteriores.',
          ],
        },
        {
          heading: '3. Pedidos de Productos y Entregas',
          items: [
            'Para pedidos web con modalidad Contra Entrega o verificación de inventario, el despacho se coordina una vez confirmado el stock disponible y los datos de envío suministrados por el cliente.',
            'Los costos estimados de transporte informados durante el checkout ($10.000 COP ciudades principales / $16.000 COP nacional aproximado) corresponden a tarifas referenciales de transportadora y se confirman antes del despacho.',
          ],
        },
        {
          heading: '4. Cursos y Academia',
          items: [
            'El envío del formulario de inscripción en Academia constituye una solicitud de cupo e información comercial autorizada; la reserva definitiva del cupo se perfecciona tras confirmar disponibilidad y matrícula con el establecimiento.',
          ],
        },
        {
          heading: '5. Validez de Aceptación Electrónica y Atención al Consumidor',
          items: [
            `Cada aceptación mediante casilla electrónica queda registrada con fecha, hora del servidor y versión del documento aceptado, constituyendo mensaje de datos válido bajo la Ley 527 de 1999.`,
            `Para peticiones, quejas o reclamos (PQR), escríbenos a ${email} o al WhatsApp ${phone}. También puedes acudir ante la Superintendencia de Industria y Comercio (SIC) en www.sic.gov.co.`,
          ],
        },
      ],
    },

    privacidad: {
      id: 'privacidad',
      route: LEGAL_ROUTES.privacidad,
      version: LEGAL_VERSIONS.privacidad,
      title: 'Política de Privacidad y Tratamiento de Datos Personales',
      subtitle: 'Ley 1581 de 2012 · Decreto 1377 de 2013 · Ley 2300 de 2023',
      updatedAt: 'Noviembre de 2026',
      intro: `En cumplimiento de la Ley Estatutaria 1581 de 2012, el Decreto Reglamentario 1377 de 2013 y la Ley 2300 de 2023 de la República de Colombia, ${spaName} (${nitText}domicilio en ${address}, correo ${email}, WhatsApp ${phone}), en calidad de Responsable del Tratamiento, informa cómo recolecta, almacena, usa y protege los datos personales suministrados en su sitio web.`,
      sections: [
        {
          heading: '1. Datos Recolectados y Principio de Minimización',
          items: [
            'Datos de identificación y contacto: nombre completo, número celular/WhatsApp y correo electrónico.',
            'Datos logísticos (solo en compras de productos): ciudad, barrio, dirección física y referencias de entrega.',
            'Datos transaccionales y de soporte: fecha/hora de cita, servicio o producto solicitado, método de pago y comprobante cuando aplique.',
            'Evidencia de autorización: fecha y hora exacta de aceptación, versión de política aceptada, formulario de origen y navegador/dispositivo (sin exponer estos datos al público).',
          ],
        },
        {
          heading: '2. Finalidades del Tratamiento',
          items: [
            'Gestionar, confirmar, recordar y atender reservas de citas, pedidos de productos y solicitudes de inscripción académica.',
            'Emitir notificaciones operativas (confirmación de reserva, verificación de pago y despacho) por correo electrónico y WhatsApp.',
            'Mantener el historial unificado de atención del cliente y cumplir obligaciones legales, contables y de garantía ante el consumidor.',
            'Enviar novedades, recordatorios y ofertas de fidelización únicamente a través de los canales autorizados por el titular y respetando horarios permitidos por la Ley 2300 de 2023 ("Dejen de Fregar"), con derecho a revocar en cualquier momento.',
          ],
        },
        {
          heading: '3. Seguridad, Confidencialidad y Cero Venta a Terceros',
          items: [
            'Los datos se almacenan en infraestructura cifrada de Google Firebase con reglas de acceso restringidas exclusivamente al personal autorizado del establecimiento.',
            'Los horarios públicos mostrados en el agendamiento en línea consultan únicamente franjas ocupadas sin mostrar ni exponer nombres, teléfonos ni correos de otros clientes.',
            `${spaName} no vende, alquila ni cede bases de datos personales a terceros ajenos a la operación logística o tecnológica estrictamente necesaria.`,
          ],
        },
        {
          heading: '4. Derechos del Titular (ARCO) y Canal de Atención',
          items: [
            'Como titular puedes Conocer, Actualizar, Rectificar, Solicitar Supresión de tus datos o Revocar la autorización otorgada (salvo deber legal o contractual vigente).',
            `Para ejercer tus derechos, envía tu solicitud al correo ${email} o por WhatsApp al ${phone}. Las consultas serán atendidas dentro de los 10 días hábiles siguientes y los reclamos dentro de los 15 días hábiles establecidos en la Ley 1581 de 2012.`,
          ],
        },
      ],
    },

    reembolso: {
      id: 'reembolso',
      route: LEGAL_ROUTES.reembolso,
      version: LEGAL_VERSIONS.reembolso,
      title: 'Política de Reembolsos, Cancelaciones, Garantías y Derecho de Retracto',
      subtitle: 'Ley 1480 de 2011 · Artículos 47 (Retracto) y 51 (Reversión)',
      updatedAt: 'Noviembre de 2026',
      intro: `${spaName} garantiza el respeto pleno a los derechos de los consumidores establecidos en el Estatuto del Consumidor de Colombia (Ley 1480 de 2011). Esta política explica de forma clara cuándo procede una cancelación, cambio, garantía, derecho de retracto o reembolso.`,
      sections: [
        {
          heading: '1. Derecho de Retracto en Compras Web (Art. 47, Ley 1480 de 2011)',
          items: [
            'Para compras no presenciales de productos o servicios contratados a distancia, el consumidor podrá ejercer el derecho de retracto dentro de los cinco (5) días hábiles siguientes a la entrega del producto o celebración de la compra, siempre que el servicio no haya comenzado a ejecutarse por acuerdo o vencimiento de la cita.',
            'Por tratarse de productos cosméticos, dermatológicos y de cuidado personal, para ejercer el retracto el producto debe devolverse intacto, sin abrir, con sellos de seguridad originales, empaque completo y sin señales de uso (excepción legal aplicable a bienes de uso personal/higiene una vez abiertos).',
            'Los costos de transporte de devolución corren por cuenta del consumidor salvo defecto o error imputable al establecimiento. La devolución del dinero se realizará dentro de los treinta (30) días calendario siguientes por el mismo medio acordado o transferencia bancaria/Nequi.',
          ],
        },
        {
          heading: '2. Cancelación y Reprogramación de Citas',
          items: [
            'Si necesitas reprogramar o cancelar una cita pagada anticipadamente, debes avisar con al menos 24 horas de anticipación al WhatsApp ' + phone + ' para conservar tu saldo a favor o solicitar devolución.',
            'Si la cancelación se solicita oportunamente antes de la prestación del servicio, podrás elegir entre reprogramar fecha/hora o recibir reembolso del valor pagado.',
            'Inasistencias sin aviso previo dentro de las 24 horas anteriores podrán sujetarse a las condiciones operativas del abono de reserva informadas previamente.',
          ],
        },
        {
          heading: '3. Garantía Legal de Productos y Reversión del Pago (Art. 51)',
          items: [
            'Todos los productos físicos cuentan con garantía legal frente a defectos de fabricación, averías de transporte reportadas al recibir o inconsistencias respecto al producto solicitado.',
            'De conformidad con el artículo 51 de la Ley 1480 de 2011, cuando la compra se realice mediante instrumentos de pago electrónico y exista fraude, operación no solicitada, producto no recibido o producto defectuoso, el consumidor podrá solicitar la reversión del pago dentro de los 5 días hábiles siguientes ante el emisor y el establecimiento.',
          ],
        },
        {
          heading: '4. Cómo Solicitar un Reembolso o Garantía',
          items: [
            `Comunícate indicando tu nombre, fecha de compra/cita y comprobante al WhatsApp ${phone} o al correo ${email}.`,
          ],
        },
      ],
    },

    cookies: {
      id: 'cookies',
      route: LEGAL_ROUTES.cookies,
      version: LEGAL_VERSIONS.cookies,
      title: 'Política de Cookies y Almacenamiento Local',
      subtitle: 'Transparencia Técnica · Navegador y Sesión',
      updatedAt: 'Noviembre de 2026',
      intro: `Esta política explica de forma transparente qué tecnologías de almacenamiento en navegador utiliza la plataforma web de ${spaName} y con qué finalidad.`,
      sections: [
        {
          heading: '1. ¿Qué tecnologías utilizamos actualmente?',
          items: [
            'Almacenamiento esencial del navegador (localStorage): se utiliza para mantener los productos agregados al carrito de compras (clave spa_cart), recordar datos de contacto previamente ingresados cuando el usuario lo completa (clave andrea_spa_client) y registrar si ya cerró este aviso informativo (andrea_spa_cookie_notice).',
            'Almacenamiento técnico de Firebase (Auth / IndexedDB): necesario únicamente para garantizar la comunicación segura con la base de datos y mantener la sesión del panel administrativo cuando corresponda.',
            'Actualmente este sitio NO utiliza cookies publicitarias de terceros ni píxeles de rastreo invasivo para venta de perfiles.',
          ],
        },
        {
          heading: '2. Control y Eliminación por Parte del Usuario',
          items: [
            'Puedes borrar o bloquear el almacenamiento local y las cookies en cualquier momento desde la configuración de privacidad de tu navegador (Chrome, Safari, Edge o Firefox).',
            'En el formulario de compra también dispones de la opción "Usar otros datos / Limpiar" para eliminar inmediatamente los datos guardados localmente en tu dispositivo.',
          ],
        },
      ],
    },
  };
};
