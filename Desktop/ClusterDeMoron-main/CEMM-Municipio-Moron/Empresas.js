class Empresa {
  constructor(nombreEmpresa, nombreResponsable, contacto, correoElectronico, direccion, logoEmpresa, paginaWeb, cuit, actividadPrincipal, descripcion, productos, categoria) {
    this.nombreEmpresa = nombreEmpresa; // nombre de la empresa
    this.nombreResponsable = nombreResponsable; // nombre del responsable a cargo
    this.contacto = contacto;
    this.correoElectronico = correoElectronico; //correo de la empresa
    this.direccion = direccion; //direccion 
    this.logoEmpresa = logoEmpresa; //logo de la empresa 
    this.paginaWeb = paginaWeb; // enlace sitio web de la empresa
    this.cuit = cuit;
    this.descripcion = descripcion; //descripcion
    this.actividadPrincipal = actividadPrincipal;
    this.productos = productos; //productos
    this.categoria = categoria; // Nueva propiedad añadida
  } 
}

const Empresas = [];

const ABAC = new Empresa(
  'ABAC S.R.L.',
  'Eduardo Cambiasso',
  '1121527010',
  'abac@abac.com.ar',
  'PITAM, Parque Industrial Tecnológico Aeronáutico',
  'LOGO_ABAC+CLAIM_ROJO-01.svg',
  'abac.com.ar',
  '30609968792',
  'FABRICACIÓN DE PRODUCTOS METÁLICOS DE TORNERÍA Y/O MATRICERÍA',
  "ABAC es una empresa argentina fundada en 1979. Se especializa en válvulas, manifolds para instrumentos, conectores, accesorios y equipos para sistemas de presión, caudal y control de fluidos en aplicaciones industriales de alta exigencia.",
  [
    "Válvulas manuales",
    "Manifolds para instrumentación",
    "Control de fluidos"
  ],
  "Equipos y Componentes Industriales"
);
Empresas.push(ABAC);

const AEROTANQUES = new Empresa(
  'Aerotanques',
  'Matías Mansila',
  '+54 9 11 7735 2263',
  'info.aerotanques@gmail.com',
  'Cap. Claudio Rosales 597, B1685 El Palomar, Provincia de Buenos Aires',
  'AEROTANQUES-colores-positivo.jpg',
  '',
  '',
  'Fabricación de tanques flexibles, sistemas de contención de fluidos y componentes hidráulicos. Soluciones aeronáuticas.',
  'Empresa especializada en soluciones para almacenamiento, contención y manejo de fluidos destinadas a los sectores de Aeronáutica, Oil & Gas, minería e industria. Desarrolla productos orientados a optimizar la logística operativa, garantizar la seguridad ambiental y responder a las exigencias de proyectos de alta complejidad.',
  [
    "Tanques flexibles para almacenamiento de líquidos",
    "Barreras de contención para derrames",
    "Componentes y accesorios hidráulicos",
    "Soluciones para almacenamiento y manejo seguro de fluidos",
    "Equipamiento para aplicaciones en Oil & Gas, minería e industria"
  ],
  "Equipos y Componentes Industriales, Seguridad y Medio Ambiente"
);
Empresas.push(AEROTANQUES);

const DECRAF = new Empresa(
  'DECRAF',
  'Pablo Castro',
  '1130372748',
  'ventas@drecaf.com',
  'Evaristo Carriego 2664',
  'drecaf.png',
  'https://www.drecaf.com',
  '30710821042',
  'Fabricación de maquinaria y equipo de uso especial n.c.p.',
  "Somos especialistas en la medición, diagnóstico y control de ruido y vibraciones, brindando soluciones integrales que garantizan seguridad operativa, cumplimiento normativo y protección del ambiente.",
  [
    "Purgadores y Filtros de aire comprimido"
  ],
  "Equipos y Componentes Industriales"
);
Empresas.push(DECRAF);

const ENERMET = new Empresa(
  'ENERMET SA',
  'Facundo Sepulveda',
  '1126891319 (whatsapp)',
  'comercial@enermetsa.com.ar',
  'Valentín Gómez 577',
  'Logo ENERMET v.24.1-05.png',
  'https://enermetsa.com.ar/',
  '33718229869',
  'Fabricacion de Carrocerias para vehiculos livianos, medianos y pesados',
  "En ENERMET nos especializamos en fabricar carrocerías con diseños innovadores y en la instalación de equipos hidráulicos avanzados. Cada proyecto representa entregar soluciones que mueven al país. Transformamos Desafíos en Soluciones,  asesorarando, diseñando y abasteciendo proyectos que enfrentan las más altas exigencias del sector como: Cajas Fijas, Camillas de Auxilio Mecánico, Volcadoras, Portavolquetes y montajes de Hidrogrúas. Ofrecemos una fabricación especializada y adaptada, orientado a maximizar el desempeño y la vida útil de cada camión. Desarrollamos soluciones que mueven a la industria.",
  [
    "Soluciones integrales para vehículos pesados / cajas fijas, hidrogrúas, portavolquetes y volcadoras"
  ],
  "Equipos y Componentes Industriales"
);
Empresas.push(ENERMET);

const FALMET = new Empresa(
  'FALMET',
  'Pablo Falduti',
  '1157621971',
  'comercial@grupofalmet.com.ar',
  'Colihue 451',
  'falmet.png',
  'https://www.grupofalmet.com.ar/',
  '30613225257',
  'DISEÑO Y FABRICACION DE PLANTAS Y EQUIPOS DE TRATAMIENTO DE AGUA, AGUA PRODUCIDA Y EFLUENTES.',
  "Diseñamos soluciones sostenibles en tratamiento de aguas, efluentes, separacion de O/W, agitacion y skids de proceso para la industria. 40 años de experiencia y certificacion ISO en diseño y fabricacion.",
  [
    "Plantas de tratamiento de agua y efluentes",
    "Equipos de agitacion y mezcla",
    "servicios de ingeniería y equipamiento ambiental"
  ],
  "Equipos y Componentes Industriales"
);
Empresas.push(FALMET);

const LIGA = new Empresa(
  'ESTABLECIMIENTO DEL OESTE S.R.L. - LIGA',
  'Sebastián Hillebrecht',
  '1146962577 / 1152204080',
  'ventas@sopletesliga.com.ar',
  'Aberastain 239, Morón, Buenos Aires',
  'liga.png',
  'http://www.sopletesliga.com.ar',
  '',
  'Fabrica de equipos y accesorios para soldadura y Oxi corte',
  "ESTABLECIMIENTO DEL OESTE S.R.L. - LIGA es una empresa metalúrgica de origen familiar con más de 50 años de trayectoria en el rubro de fabricación de sopletes para soldadura y accesorios para los mismos como válvulas reguladoras de presión, elementos de seguridad, etc.",
  [
    "Sopletes para soldadura",
    "Sopletes para corte",
    "Válvulas reguladoras de presión para gases comprimidos",
    "Válvulas de seguridad",
    "Sopletes para gas envasado",
    "Insumos para soldadura"
  ],
  "Equipos y Componentes Industriales"
);
Empresas.push(LIGA);

const MIRBLA = new Empresa(
  'MIRBLA SA',
  'Claudio Blanco',
  '1140972669',
  'info@mirbla-sa.com.ar',
  'Valentín Gomez 151 Haedo',
  'mirbla.png',
  'https://mirbla-sa.com.ar/',
  '33602413379',
  'FABRICACION DE COMPRESORES, GRIFOS Y VALVULAS',
  "Empresa con 45 Años de expericiencia en el Mercado del OIL & GAS y Tratamiento  de Aguas y Efluentes.",
  [
     "Fabricación de Bombas Dosificadoras / Sistemas de Dosificación / Plantas formuladoras de Emulsiones/ Muestreadores de Gas / Muestreadores de Petróleo / Odorizadores"
  ],
  "Equipos y Componentes Industriales"
);
Empresas.push(MIRBLA);

const MM = new Empresa(
  'MM REDUCTORES',
  'Hugo Martinez',
  '1146974610',
  'recepcion@mmreductores.com.ar',
  'Mburucuyá 560',
  'MM reductores.jpg',
  'www.mmreductores.com.ar ',
  '30715813439',
  'FABRICACIÓN DE COJINETES, ENGRANAJES, TRENES DE ENGRANAJE Y PIEZAS DE TRANSMISIÓN',
  "MMreductores se encuentra equipada con moderna tecnología; lo que permite integrarse a los mercados internacionales, compitiendo con países altamente tecnificado. Producimos una variada línea de equipos de gran calidad y de vital importancia para el crecimiento y modernización de la industria. Contamos  para ello con personal técnicamente capacitado para realizar los más importantes proyectos de Ingeniería",
  [
    "Reductores y Motoreductores a sinfín y corona",
    "Reductores y Motoreductores a engranajes"
  ],
  "Servicios de Ingeniería y Consultoría"
);
Empresas.push(MM);

const PARCT = new Empresa(
  'PARCT SRL',
  'Eduardo Turano',
  '1146598642 / 1146509783 /1131241433',
  'info@parct.com.ar',
  'El Ceibo 586, Haedo',
  'parct.png',
  'www.parct.com.ar',
  '30523000116',
  'FABRICACIÓN DE MÁQUINAS HERRAMIENTA',
  "Fabricación de máquinas y herramientas para tuberías.",
  [
    "Roscadoras",
    "Ranuradoras",
    "Biseladoras",
    "Cortatubos"
  ],
  "Servicios de Ingeniería y Consultoría, Equipos y Componentes Industriales"
);
Empresas.push(PARCT);

const OBDULIO = new Empresa(
  'OBDULIO PENNELLA S.A.',
  'Fabio Pennella',
  '1125758433',
  'info@cincado.com',
  '9 de Julio 750',
  'opsa.jpg',
  'http://www.cincado.com',
  '30594228592',
  'TRATAMIENTO Y REVESTIMIENTO DE METALES Y TRABAJOS DE METALES EN GENERAL',
  "Obdulio Pennella S.A. es una compañía líder en tratamientos superficiales de metales, especializada en servicios como cincado electrolítico, fosfatizado al manganeso, pavonado, niquelado y rotofinish. Con un enfoque en la calidad certificada y la mejora continua, brinda soluciones técnicas a industrias como la petrolera, alimentaria, de herrajes, construcción, hospitales y laboratorios, automotriz y maquinaria agrícola.",
  [
    "Tratamientos superficiales"
  ],
  "Equipos y Componentes Industriales"
);
Empresas.push(OBDULIO);

const SANINAR = new Empresa(
  'SANINAR S.R.L.',
  'Rubén Sansot',
  '11-5010-2306 / 4458-3336',
  'info@saninar.com.ar',
  'Luis Domínguez 2846, Castelar, Provincia de Buenos Aires',
  'saninar.svg',
  'https://saninar.com.ar',
  '30711289786',
  'Saneamiento integral, tratamiento de efluentes cloacales y biodigestores.',
  'Empresa argentina especializada en soluciones de saneamiento y gestión ambiental integral. Ofrece, instala y realiza mantenimiento de biodigestores y plantas de tratamiento de efluentes como una alternativa técnica para el tratamiento de líquidos cloacales.',
  [
    "Instalación y mantenimiento de biodigestores",
    "Plantas de tratamiento de efluentes cloacales",
    "Sistemas de infiltración de líquidos cloacales",
    "Servicios de saneamiento y gestión ambiental"
  ],
  "Seguridad y Medio Ambiente, Servicios de Ingeniería y Consultoría"
);
Empresas.push(SANINAR);

const SERO = new Empresa(
  'SERO ELECTRIC S.A.',
  'Ivan Alejandro Naya',
  '+54 9 11 3505-3200', 
  'ventas@seroelectric.com',
  'Avenida Figueroa Alcorta 500',
  'SERO.png',
  'www.seroelectric.com',
  '30660840199',
  'Desarrollo y produccion de movilidad electrica.',
  "Sero Electric es una empresa que se dedica al desarrollo y fabricacion de vehiculos electricos livianos, Categoria L6. Hemos desarrollado a un total de 6 versiones de vehículos, para 2 y 4 pasajeros, vehículos de carga, vehículos especiales para logística, etc.",
  [
    "Vehiculos Eléctricos"
  ],
  "Tecnologías y Automatización"
);
Empresas.push(SERO);

const TODARELLO = new Empresa(
  'TODARELLO Y CIA S.R.L.',
  'Damián Todarello',
  '114489-3333/34',
  'ventas@tarewa.com',
  'Huaura 235',
  'tarewa.png',
  'http://www.tarewa.com',
  '30550358553',
  'Fabricación de maquinaria y equipo de uso general n.c.p.',
  "Resistencias eléctricas industriales. Sistemas de calefacción y control. 60 años liderando el mercado de la calefacción industrial.",
  [
    "Resistencias Eléctricas"
  ],
  "Equipos y Componentes Industriales"
);
Empresas.push(TODARELLO);

const WEST = new Empresa(
  'WEST LUBRICANTES S.A.C.E.I.',
  'Luis Lavarini',
  '1163087838/ 1123766358',
  'ventas@westlubricantes.com.ar / ventas2@westlubricantes.com.ar',
  'Parque Industrial UIO La Cantábrica',
  'WEST.png',
  'https://west-lubricantes.webnode.page/',
  '30551716569',
  'FABRICACIÓN DE PRODUCTOS DE LA REFINACIÓN DEL PETRÓLEO',
  "West Lubricantes es una empresa argentina con 60 años de experiencia en la formulación y elaboración de aceites y grasas lubricantes, estándares y especiales.",
  [
    "Lubricantes para engranajes y reductores",
    "aceite para motores diesel pesado",
    "anticongelantes y refrigerantes para sistemas de enfriamiento",
    "hidráulicos, lubricantes para cadenas y cinta transportadoras y grasas para rodamientos"
  ],
  "Tecnologías y Automatización, Insumos Industriales" 
);
Empresas.push(WEST);

const WPG = new Empresa(
  'WPG SRL',
  'Daiana Mamone',
  '1158121644',
  'info@wpgsrl.com.ar',
  'Juan José Castelli 125',
  'wpg.png',
  'https://www.wpgsrl.com.ar/',
  '30711310351',
  'PROVISION DE INGENIERIA PARA TRATAMIENTO DE AGUAS Y EFLUENTES',
  "WPG es una empresa argentina con 15 años de trayectoria dedicada a la ingeniería en el tratamiento de aguas y efluentes, como así también a la provisión de partes y equipos.",
  [
    "Servicios de ingeniería: Compuertas, Bombas dosificadoras, válvulas, seditubos, sistemas de tratamiento, antracita, sopladores, difusores, prensas, plantas compactas y repuestos"
  ],
  "Seguridad y Medio Ambiente"
);
Empresas.push(WPG);

const YACO = new Empresa(
  'YACO',
  'Marcelo Alejandro Vázquez',
  '1120877006 / 1151255876',
  'atcomercial@yaco-sa.com',
  'General Luis María Campos 596',
  'yaco.png',
  'http://www.yaco-sa.com',
  '30527260406',
  'FABRICACIÓN DE PRODUCTOS DE CAUCHO N.C.P.',
  "Yaco es una empresa argentina dedicada desde 1941 a la fabricación de caños curvos y mangueras para los mercados automotrices, industriales y agrícolas.",
  [
    "Mangueras conformadas para todo tipo de motorización (agua y combustible)",
    "Mangueras Industriales"
  ],
  "Equipos y Componentes Industriales"
);
Empresas.push(YACO);
