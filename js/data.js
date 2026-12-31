/**
 * Catálogo de menú, agenda cultural y preguntas frecuentes de Típicos Pinoleros.
 * Separado de la lógica de interfaz para facilitar actualizaciones.
 */
window.PINOLEROS_DATA = {
  restaurant: {
    name: "Típicos Pinoleros",
    address: "Frente a la Estatua de Monseñor Lezcano, Managua, Nicaragua",
    whatsappNumber: "50589737525",
    displayPhone: "+505 8973-7525",
    instagramHandle: "@tipicospinoleros.nic",
    openHour: 7,
    closeHour: 23
  },

  categories: [
    { id: "todos", label: "Todos" },
    { id: "desayunos", label: "Desayunos" },
    { id: "fuertes", label: "Platos Fuertes" },
    { id: "sopas", label: "Domingos y Sopas" },
    { id: "antojitos", label: "Antojitos" },
    { id: "bebidas", label: "Bebidas Típicas" }
  ],

  menu: [
    {
      id: "des-pinolero",
      category: "desayunos",
      name: "Desayuno Típico Pinolero",
      price: 240,
      tag: "7:00 a.m. – 11:30 a.m.",
      description: "Gallo pinto tradicional, dos huevos al gusto, queso frito o fresco, crema pura, plátano maduro frito y tortillas de maíz recién palmeadas."
    },
    {
      id: "des-nacatamal",
      category: "desayunos",
      name: "Nacatamal Tradicional de Cerdo",
      price: 195,
      tag: "Fines de semana",
      description: "Masa de maíz sazonada con naranja agria y achiote, carne de cerdo adobada, arroz, papa, tomate, chiltoma y hierbabuena en hoja de plátano; servido con pan y café."
    },
    {
      id: "des-bistec",
      category: "desayunos",
      name: "Desayuno con Bistec Encebollado",
      price: 295,
      tag: "7:00 a.m. – 11:30 a.m.",
      description: "Suave bistec de res salteado en cebolla y chiltoma, acompañado de gallo pinto, cuajada fresca, maduros y tortillas calientes."
    },
    {
      id: "fue-carne-asada",
      category: "fuertes",
      name: "Carne Asada a las Brasas",
      price: 380,
      tag: "Especialidad de la casa",
      description: "Corte seleccionado de res marinado en naranja agria, ajo y achiote al carbón. Servido con gallo pinto, queso frito, tajadas maduras y ensalada fresca."
    },
    {
      id: "fue-churrasco",
      category: "fuertes",
      name: "Churrasco Pinolero",
      price: 460,
      tag: "Al carbón",
      description: "Corte premium de lomo a la parrilla bañado en chimichurri artesanal de la casa, acompañado de tostones, gallo pinto y vegetales asados."
    },
    {
      id: "fue-vaho",
      category: "fuertes",
      name: "Vaho Tradicional",
      price: 360,
      tag: "Cocción lenta",
      description: "Carne de res curada y cocida al vapor en hojas de plátano junto a yuca, plátano verde y maduro; coronado con ensalada de repollo curtida."
    },
    {
      id: "fue-ejecutivo",
      category: "fuertes",
      name: "Almuerzo Ejecutivo del Día",
      price: 260,
      tag: "Lunes a viernes",
      description: "Proteína del día a elegir (res, pollo a la plancha o cerdo en salsa), arroz, frijoles, ensalada fresca, tortilla y fresco natural."
    },
    {
      id: "fue-indio-viejo",
      category: "fuertes",
      name: "Indio Viejo",
      price: 330,
      tag: "Receta ancestral",
      description: "Guiso espeso de carne de res desmenuzada con masa de maíz, hierbabuena, naranja agria y achiote; servido con arroz blanco y maduro."
    },
    {
      id: "sop-mondongo",
      category: "sopas",
      name: "Sopa de Mondongo",
      price: 340,
      tag: "Especial de domingo",
      description: "Caldo sustancioso preparado desde la madrugada con mondongo tierno, yuca, elote, chayote, plátano verde, hierbabuena y aguacate."
    },
    {
      id: "sop-res",
      category: "sopas",
      name: "Sopa de Res Tradicional",
      price: 320,
      tag: "Especial de domingo",
      description: "Costilla y posta de res cocidas lentamente con verduras de temporada, elote dulce y culantro, acompañada de arroz y limón."
    },
    {
      id: "sop-gallina",
      category: "sopas",
      name: "Sopa de Gallina con Albóndigas",
      price: 330,
      tag: "Especial de domingo",
      description: "Caldo aromático de gallina india con albóndigas de masa condimentadas con hierbabuena, verduras frescas y tortillas."
    },
    {
      id: "ant-chancho-yuca",
      category: "antojitos",
      name: "Chancho con Yuca",
      price: 265,
      tag: "Todo el día",
      description: "Trozos crujientes de cerdo frito servidos sobre yuca cocida suave y ensalada criolla de repollo con tomate y chile."
    },
    {
      id: "ant-vigoron",
      category: "antojitos",
      name: "Vigorón Granadino",
      price: 245,
      tag: "Todo el día",
      description: "Yuca cocida al punto, chicharrón crocante y ensalada de repollo curtido en vinagre de guineo, presentado en hoja de chagüite."
    },
    {
      id: "ant-quesillo",
      category: "antojitos",
      name: "Quesillo Especial en Tortilla",
      price: 165,
      tag: "Tardes típicas",
      description: "Tortilla grande con queso trenzado suave, cebolla encurtida en vinagre y abundante crema fresca."
    },
    {
      id: "beb-pinolillo",
      category: "bebidas",
      name: "Pinolillo Batido Tradicional",
      price: 95,
      tag: "Bebida nacional",
      description: "Maíz tostado y cacao molido batido en leche fría con un toque de canela y azúcar morena."
    },
    {
      id: "beb-cacao",
      category: "bebidas",
      name: "Cacao Nicaragüense Helado",
      price: 105,
      tag: "Artesanal",
      description: "Cacao puro tostado y molido en casa, preparado con leche y canela en jícara o vaso alto."
    },
    {
      id: "beb-chicha",
      category: "bebidas",
      name: "Chicha de Maíz",
      price: 85,
      tag: "Refrescante",
      description: "Bebida tradicional de maíz rojo fermentado suavemente, aromatizada con vainilla y piña."
    },
    {
      id: "beb-grama",
      category: "bebidas",
      name: "Fresco de Grama con Limón",
      price: 85,
      tag: "Natural",
      description: "Infusión fría de raíz de grama con jugo de limón recién exprimido."
    }
  ],

  agenda: [
    {
      day: "Viernes · Noche",
      title: "Velada Romántica y Boleros",
      description: "Música en vivo desde las 7:00 p.m. ideal para cenas en pareja, celebraciones familiares y cortes a las brasas."
    },
    {
      day: "Sábado · Noche",
      title: "Noche Bailable y Música de Antaño",
      description: "Repertorio matancero y clásico en vivo en el salón principal. Se recomienda reservar mesa con anticipación."
    },
    {
      day: "Domingo · Día",
      title: "Olla Dominical y Nacatamales",
      description: "Desayuno con nacatamales desde las 7:00 a.m. y servicio de sopas tradicionales (mondongo, res y gallina) a partir del mediodía."
    }
  ],

  faqs: [
    {
      question: "¿Es necesario reservar con anticipación?",
      answer: "Para desayunos y almuerzos entre semana atendemos por orden de llegada y por reserva. Para noches de viernes y sábado con música en vivo, o mesas familiares los domingos, recomendamos apartar su mesa con anticipación."
    },
    {
      question: "¿Atienden eventos privados, cumpleaños o almuerzos corporativos?",
      answer: "Sí. Contamos con mesas amplias en el salón principal y coordinación de menús para grupos de más de 12 personas. Puede indicarlo en el formulario de reserva o escribirnos a nuestras líneas de eventos (+505 5866-4787 / +505 7616-4592)."
    },
    {
      question: "¿Cómo confirmo mi solicitud de reservación?",
      answer: "Al enviar el formulario obtendrá un código de solicitud y podrá enviarlo con un solo clic por WhatsApp (+505 8973-7525) o copiar el resumen para enviarlo por mensaje directo a @tipicospinoleros.nic en Instagram."
    },
    {
      question: "¿Cuál es el horario de atención del restaurante?",
      answer: "Abrimos todos los días de lunes a domingo en horario continuo de 7:00 a.m. a 11:00 p.m., frente a la Estatua de Monseñor Lezcano en Managua."
    }
  ]
};
