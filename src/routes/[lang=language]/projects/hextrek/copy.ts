export const translations = {
	en: {
		description:
			'A privacy-first, local-only mobile application leveraging modern React Native tools for high-performance mapping and database operations.',
		imageAlt: 'HexTrek — App preview',
		gridTag: 'H3 Grid',
		privacyTag: 'Privacy-First',
		lead: 'A privacy-first, local-only mobile exploration application.',
		role: 'Role',
		roleValue: 'Technical Architect / Mobile Developer',
		focus: 'Focus',
		focusValue:
			'Local-first architecture, hardware-level encryption, JSI database operations, offline vector mapping.',
		concept: 'The "Fog of War" Concept',
		intro:
			'HexTrek is a mobile application built on the "fog of war" mechanic found in many exploration games. It encourages users to walk and explore their physical surroundings by tracking their real-world movements and converting those tracks into a "revealed" percentage of a map.',
		difference: 'The crucial differentiator of HexTrek is its',
		localPrivacy: 'strict adherence to local-first privacy',
		privacyDetails:
			". Unlike commercial tracking or fitness apps, HexTrek does not transmit continuous GPS telemetry to a remote server. All data is securely processed, encrypted, and stored entirely on the user's device. The application can function completely offline once the initial map tiles for a city are downloaded.",
		features: 'Core Functionality',
		trackingLabel: 'Background Location Tracking:',
		tracking:
			"The app continuously monitors the user's location via the device's GPS while they are walking.",
		indexingLabel: 'Hexagonal Grid Indexing:',
		indexing:
			"Instead of saving raw latitude/longitude points (which are heavy and difficult to calculate area with), the app converts GPS coordinates into Hexagon IDs using Uber's H3 grid system.",
		storageLabel: 'Encrypted Local Storage:',
		storage:
			'The generated Hexagon IDs are saved to a local, heavily encrypted database (SQLCipher). The database only stores unique IDs, keeping the file size incredibly small even after years of use.',
		renderingLabel: 'Offline Map Rendering:',
		rendering:
			'When the user opens the app, it queries the local database for all visited Hexagon IDs, converts them back into geographical polygons, and renders them as a colored "revealed" overlay on an offline vector map.',
		progressLabel: 'Neighborhood Completion:',
		progress:
			"The app calculates what percentage of a specific neighborhood or suburb has been explored by comparing the user's visited hexagons against the total number of hexagons that fit within the neighborhood's geometric boundaries (sourced from OpenStreetMap).",
		architecture: 'Technical Architecture & Stack',
		architectureIntro:
			'The application is built using a cross-platform approach with a strong emphasis on high-performance native bridges (JSI) for database operations.',
		framework: '1. The Frontend Framework: React Native',
		frameworkDetails:
			'React Native is used for the UI and business logic. It provides the necessary ecosystem for cross-platform development while offering robust plugins for background tasks and hardware-level encryption APIs.',
		mapEngine: '2. The Map Engine: MapLibre GL Native',
		mapEngineDetails:
			') is chosen because it is fully open-source and free of the hidden telemetry or background tracking often found in commercial mapping SDKs.',
		offlineLabel: 'Offline Capability:',
		offlineConfig:
			'MapLibre’s offlineManager is utilized to download vector tile packs locally. The map is configured with a custom',
		offlineResult:
			'pointing to these local assets, ensuring zero network calls are made to render the map during an exploration session.',
		gridEngine: '3. The Grid Engine: Uber H3',
		gridIntro: 'Uber’s H3 system (via the',
		gridDetails:
			'community fork) divides the world into cells. The app uses resolution 10 or 11. The native fork runs the grid-indexing computations in React Native.',
		databaseTitle: 'The Encrypted Database: OP-SQLite + SQLCipher',
		databaseIntro: 'This is the core of the privacy architecture (',
		jsiLabel: 'JSI Performance:',
		jsiDetails:
			'OP-SQLite uses the JavaScript Interface (JSI), bypassing the JSON bridge used by older React Native SQLite libraries. This allows synchronous inserts during frequent GPS updates while reducing work on the UI.',
		encryptionLabel: 'SQLCipher Encryption:',
		encryptionDetails:
			'OP-SQLite provides native support for SQLCipher, enabling transparent 256-bit AES encryption of the database file.',
		securityTitle: '4. Native Security: Keychain/Keystore',
		securityIntro: 'To protect the database encryption key, HexTrek uses',
		securityDetails:
			'. On first launch, the app generates a cryptographically secure random 256-bit key and saves it using the operating system’s security mechanisms. When the app opens, it retrieves the key and passes it to OP-SQLite to unlock the local database.'
	},
	es: {
		description:
			'Una aplicación móvil que prioriza la privacidad, con datos locales y herramientas de React Native para mapas y operaciones de base de datos de alto rendimiento.',
		imageAlt: 'HexTrek — vista previa de la aplicación',
		gridTag: 'Cuadrícula H3',
		privacyTag: 'Privacidad',
		lead: 'Una aplicación móvil de exploración que procesa tus datos en el dispositivo.',
		role: 'Rol',
		roleValue: 'Arquitecto técnico y desarrollador móvil',
		focus: 'Áreas clave',
		focusValue:
			'Arquitectura local, cifrado respaldado por hardware, operaciones de base de datos con JSI y mapas vectoriales sin conexión.',
		concept: 'El concepto de «niebla de guerra»',
		intro:
			'HexTrek es una aplicación móvil inspirada en la «niebla de guerra» de los juegos de exploración. Anima al usuario a caminar y conocer su entorno registrando sus desplazamientos y convirtiéndolos en un porcentaje del mapa que queda al descubierto.',
		difference: 'Lo que distingue a HexTrek es su',
		localPrivacy: 'compromiso con la privacidad y el procesamiento local',
		privacyDetails:
			'. A diferencia de otras aplicaciones de seguimiento o de actividad física, HexTrek no envía datos continuos del GPS a un servidor remoto. Los datos se procesan, cifran y guardan en el dispositivo. Tras descargar las teselas de la ciudad, la aplicación puede funcionar sin conexión.',
		features: 'Funciones principales',
		trackingLabel: 'Ubicación en segundo plano:',
		tracking: 'La aplicación consulta el GPS del dispositivo mientras el usuario camina.',
		indexingLabel: 'Indexación con una cuadrícula hexagonal:',
		indexing:
			'En lugar de guardar coordenadas de latitud y longitud, que ocupan más y dificultan el cálculo de áreas, la aplicación las convierte en identificadores de celdas mediante H3 de Uber.',
		storageLabel: 'Almacenamiento local cifrado:',
		storage:
			'Los identificadores se guardan en una base de datos local cifrada con SQLCipher. Al conservar solo identificadores únicos, el archivo sigue ocupando poco espacio con el paso del tiempo.',
		renderingLabel: 'Mapas sin conexión:',
		rendering:
			'Al abrir la aplicación, se consultan los identificadores de las celdas visitadas, se convierten en polígonos y se dibujan como una capa de color sobre el mapa vectorial sin conexión.',
		progressLabel: 'Progreso por barrio:',
		progress:
			'La aplicación compara las celdas visitadas con todas las que encajan dentro de los límites del barrio, obtenidos de OpenStreetMap, para calcular el porcentaje explorado.',
		architecture: 'Arquitectura y tecnologías',
		architectureIntro:
			'La aplicación es multiplataforma y emplea interfaces nativas de alto rendimiento (JSI) para las operaciones de base de datos.',
		framework: '1. Interfaz con React Native',
		frameworkDetails:
			'React Native gestiona la interfaz y la lógica de la aplicación, y aporta bibliotecas para tareas en segundo plano y APIs de cifrado respaldadas por hardware.',
		mapEngine: '2. Motor cartográfico con MapLibre GL Native',
		mapEngineDetails:
			') es de código abierto y prescinde de la telemetría oculta y el seguimiento en segundo plano presentes en algunos SDK cartográficos comerciales.',
		offlineLabel: 'Uso sin conexión:',
		offlineConfig:
			'El gestor offlineManager de MapLibre descarga paquetes de teselas vectoriales en el dispositivo. El mapa se configura con un',
		offlineResult:
			'que apunta a estos recursos y permite dibujar el mapa sin peticiones de red durante la exploración.',
		gridEngine: '3. Cuadrícula H3 de Uber',
		gridIntro: 'El sistema H3 de Uber (mediante la variante comunitaria',
		gridDetails:
			') divide el mundo en una cuadrícula de celdas. La aplicación usa una resolución de 10 u 11. La variante nativa permite ejecutar los cálculos de indexación en React Native con fluidez.',
		databaseTitle: 'Base de datos cifrada con OP-SQLite y SQLCipher',
		databaseIntro: 'Esta biblioteca es la base de la arquitectura de privacidad (',
		jsiLabel: 'Rendimiento con JSI:',
		jsiDetails:
			'OP-SQLite usa la interfaz JSI de JavaScript y evita el puente JSON de bibliotecas anteriores. Así puede realizar escrituras síncronas cuando el GPS se actualiza con frecuencia, con el objetivo de reducir la carga sobre la interfaz.',
		encryptionLabel: 'Cifrado con SQLCipher:',
		encryptionDetails:
			'OP-SQLite admite SQLCipher de forma nativa y permite cifrar el archivo de la base de datos con AES de 256 bits.',
		securityTitle: '4. Seguridad nativa con Keychain y Keystore',
		securityIntro: 'Para proteger la clave de cifrado de la base de datos, HexTrek usa',
		securityDetails:
			'. Al iniciar la aplicación por primera vez, se genera una clave aleatoria de 256 bits con un generador criptográficamente seguro. La clave se guarda mediante los mecanismos de seguridad de iOS o Android. Al abrir la aplicación, se recupera y se pasa a OP-SQLite para desbloquear la base de datos.'
	}
};
