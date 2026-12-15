export const translations = {
	en: {
		description:
			'Symbiosis is a Unity ECS case study with flow-field navigation benchmarked at 4,000 agents, distance-based conveyor simulation, and a URP tilt-shift effect.',
		shareAlt:
			'Symbiosis logo beside a colony of blue microorganisms following green flow-field arrows.',
		lead: 'Shared navigation, offscreen conveyor simulation, and a microscope-inspired rendering pipeline.',
		project: 'University team prototype',
		role: 'My role',
		roleValue: 'Gameplay programming, systems design, and technical art',
		team: 'Team',
		production: 'Development',
		productionValue: 'About 4 months of preproduction and 8 months of production',
		toc: 'On this page',
		overview: {
			shortTitle: 'Overview',
			title: 'Building a colony of microorganisms',
			context:
				'Symbiosis is an unfinished university team prototype about building and managing colonies of microorganisms. The player develops a colony, directs its organisms toward materials, and connects production and storage with living conveyors.',
			contributionTitle: 'My contribution',
			contribution:
				'I originated the concept, helped produce the project, and was one of two developers working on its more complex Unity systems. I worked on microorganism navigation and crafting, conveyor and inventory systems, distance-based simulation, and UI animation with tweens. The demo HUD shows the active agent count or shipment state while the scene effect runs underneath.'
		},
		media: {
			openImage: 'Open full-size image',
			hero: {
				title: 'The colony responds to a moving resource source',
				caption:
					'In this silent overview, 2,000 Bluemebas redirect together as the source moves. Green arrows show the shared field among scattered rock obstacles.'
			},
			field: {
				title: 'Shared concentration field',
				alt: 'A wide view of blue Bluemebas swimming through green direction arrows among scattered rocks.',
				caption: 'Direction arrows show how the shared concentration field steers the colony.'
			},
			closeup: {
				title: 'A flow field at organism scale',
				caption:
					'The camera moves toward the Bluemebas as they turn to follow a relocated source. At this scale, their gradual turns and individual sway are visible.'
			},
			obstacles: {
				title: 'Routing around the solid barrier',
				caption:
					'The field directs agents around both ends of a continuous rock wall and through gaps between the loose rocks.'
			},
			conveyor: {
				title: 'Follow an amoeba conveyor',
				caption:
					'Bluemebas carry individual resources between Lipothec mushrooms. Pulling back switches to overview meshes, and the storage counter keeps advancing.'
			},
			detailed: {
				title: 'Close view',
				alt: 'A line of blue amoebas carries colored cargo between two yellow mushrooms.',
				caption:
					'Detailed carriers collect and deliver resources, then return in the adjacent lane.'
			},
			aggregate: {
				title: 'Overview',
				alt: 'A wide shot shows the full two-lane conveyor route, smaller carriers, and storage counters.',
				caption:
					'The camera pulls back to lighter meshes while the destination continues receiving resources.'
			},
			restored: {
				title: 'Return to detail',
				alt: 'A carrier approaches a yellow mushroom with cargo as the camera returns to the detailed route.',
				caption: 'When the camera returns, carriers and cargo reflect the current shipment state.'
			},
			effectOff: {
				title: 'Effect off',
				alt: 'Comparison frame with a detailed resource marker, field arrows, and rocks across the view.'
			},
			effectOn: {
				title: 'Effect on',
				alt: 'The same camera frame with a sharp resource marker and softened rocks near the bottom edge.'
			},
			effectCrops: {
				title: 'Annotated comparison and crops',
				alt: 'Matched frames with crops of the sharp resource marker and a peripheral rock, with tilt shift off and on.',
				caption: 'The crops isolate one region inside the focus band and one beyond it.'
			}
		},
		navigation: {
			shortTitle: 'Navigation',
			title: 'A shared flow field for thousands of microorganisms',
			intro:
				'Each material has a shared grid of concentration and direction. In open water, concentration falls with distance from the resource’s exact position. When obstacles are present, the system rasterizes their footprints and builds travel distances outward from the source with a priority queue. Cells with a clear line of sight can still use direct distance.',
			routing:
				'Movement validation checks the cells crossed by a proposed step and rejects diagonal corner cuts. The portfolio shots use rock footprints as blocked cells throughout the field. Agents spawn in walkable cells and follow the same field around loose rocks and the continuous barrier.',
			steering:
				'The system rebuilds concentration and direction when sources or obstacles change. A parallel Burst job derives the world-space direction from the concentration gradient, and a shared decay value fades the signal between emissions. Each organism bilinearly samples the four nearest cell centers for heading and concentration, then slows near the source. Gradual turns, individual sway, and short-range separation give the colony organic motion.',
			diagram: {
				title: 'Navigation workflow',
				alt: 'Direct or routed distances feed a shared field. Bilinear samples and bounded neighbor checks drive each agent’s steering and separation.',
				caption:
					'The grid handles the route once per material. Each agent samples the field and steers around nearby agents.'
			},
			codeTitle: 'Bilinear field sampling and steering',
			workTitle: 'Keeping the per-frame work predictable',
			work: 'Movement jobs reuse a persistent spatial hash, grow it with the population, and examine at most eight candidates per nearby bucket. Resource pickup schedules physics queries only when dropped items or veins are present.',
			rendering:
				'The navigation and conveyor demos share a Bluemeba prefab and its LOD meshes. Entities Graphics selects the 1,150-triangle overview mesh for wide shots and the 31,488-triangle model close to the camera. The switch saves about 96% of the model geometry per agent. All active agents use the same steering and obstacle checks at either render detail.',
			batching:
				'The toon shaders support DOTS instancing, allowing agents with a shared mesh, submesh, material, and pass to batch together. In one sampled Game View frame with 2,000 agents, Entities Graphics reported one batch, 22 draw commands, and eight draw ranges across its rendering work.',
			referencesIntro:
				'The design draws on shared-field routing, direct steering in visible cells, and Reynolds’s local separation behavior.',
			references: [
				'How to RTS: Basic Flow Fields',
				'Elijah Emerson: Flow Field Tiles',
				'OpenSteer separation source'
			]
		},
		conveyor: {
			shortTitle: 'Conveyors',
			title: 'Conveyors that keep working outside the camera',
			intro:
				'During production I worked on treating distant simulation as an accounting problem. Distant conveyors and crafting systems advance through simplified calculations, then sync their detailed presentation when the player returns. A conveyor can calculate how many resources reach a destination over an interval and reconstruct the carriers from that state. The portfolio scene reconstructs that idea with the game’s conveyor mechanics and artwork.',
			route:
				'Bluemebas pick up individual resources at a Lipothec mushroom, carry them on their heads to the destination, and swim back in an adjacent lane. In the game, linked conveyor nodes create the route and carrier inventory slots hold the resources. The reconstruction uses a fixed pickup cadence, the game’s head attachment point, and the seven resource prefabs.',
			accounting:
				'One clock drives the route. Each pickup reserves space at the destination, and the item counts as stored once the handoff completes. The clock gives constant-time inventory totals at every zoom level. Travel time is measured in pickup ticks, and total admissions are limited by the stock at the source and capacity at the destination.',
			presentation:
				'The camera controls presentation independently. Close views show the detailed models and handoffs, while the overview uses inexpensive meshes and the same carrier positions. Two zoom thresholds keep the LOD from flickering during a slow camera move. A frustum check skips carrier animation and cargo presentation while the route is offscreen. A pool reuses the seven cargo models. When the route comes back into view, carriers and shipments are reconstructed from the current clock.',
			diagram: {
				title: 'Conveyor accounting and presentation',
				alt: 'The route clock computes inventory and shipment state. The camera independently skips offscreen presentation or chooses a visible level of detail.',
				caption:
					'Inventory remains current offscreen. The camera changes the visual work required to present that inventory.'
			},
			codeTitle: 'Constant-time route accounting',
			frameTitle: 'Close, overview, and restored frames'
		},
		tilt: {
			shortTitle: 'Tilt shift',
			title: 'Tilt shift for the microscope view',
			intro:
				'In photography, tilting the lens rotates the plane of focus. From above, crisp subject detail and softer foreground and background can make a scene feel miniature. Symbiosis recreates the selective focus with a rotatable band in screen space. Its position and angle follow the shot’s subject. The band’s width protects the organisms, field arrows, and handoffs, and a gradual transition softens the layers of reef and other props around them. Unity draws the HUD after the scene effect, so it stays legible.',
			renderGraph:
				'A URP Volume supplies intensity, band position, angle, width, transition, and blur strength. The Render Graph feature runs before URP’s built-in post-processing, after the opaque and transparent scene color is available. It prefilters the camera color at one quarter of the original width and height, then applies separate horizontal and vertical Gaussian passes. The distance beyond the focus band determines each sample’s blur radius.',
			composite:
				'The final pass composites at full resolution, retaining the original color inside the sharp band and preserving the source alpha. It hands the new camera-color texture to the rest of the graph through UniversalResourceData.cameraColor. An intensity or blur strength of zero bypasses the passes.',
			diagram: {
				title: 'Tilt-shift Render Graph',
				alt: 'Scene color is prefiltered and blurred in two passes. Volume settings drive the blur and composite, which combines sharp source color with the blur before URP post-processing and UI.',
				caption:
					'The dashed path carries the sharp full-resolution image directly into the composite. The blur passes work at quarter width and height.'
			},
			codeTitle: 'Focus mask and blur radius',
			comparisonTitle: 'The same frame, with and without tilt shift',
			comparison:
				'The camera and simulation frame are identical. The resource marker and nearby field arrows remain readable, while a rock outside the focus band softens.',
			test: 'A pixel test renders a high-contrast chart with both the PC and Mobile URP assets. It compares detail in the center band and at the edges, moves the band to verify that focus follows the Volume, and disables camera post-processing to check that the original detail returns.',
			references: [
				'Cambridge in Colour: Lens tilt and focus',
				'Unity 6.3: URP Render Graph workflow'
			]
		},
		performance: {
			shortTitle: 'Performance',
			title: 'Measured performance',
			method:
				'These are whole-frame timings from a 1920 × 1080 Linux release player with VSync disabled. The benchmark used Unity 6000.3.21f1, Vulkan, a GeForce RTX 3070 Laptop GPU, and an Intel Core i7-11800H. Each population and map had three 20-second samples after five seconds of warm-up. Counts are active ECS agents, and the videos use a fixed 60 fps capture rate.',
			interpretation:
				'The benchmark uses two maps, open water and a single solid barrier. The portfolio videos use the rock-dressed field. The 4,000-agent runs increase density within the same footprint and met the 16.67 ms p99 frame budget in all three trials on both maps.',
			profiling:
				'The optimized release timings include navigation, job scheduling, and rendering. Agents using the overview mesh retain their movement and obstacle checks.',
			conveyor:
				'At the same wide conveyor camera, Game View reported 1,554,337 rendered triangles at full detail and 974,689 in overview, a 37.3% reduction across the 30-frame samples. The capture checks the mesh each carrier uses and the delivery total at the final frame. After 840 frames, 20 items reached storage, eight were in transit, and eight remained at the source.',
			focusMeasurement:
				'In the latest matched tilt-shift pair, mean horizontal luminance difference around the resource marker was 4.049 with the effect off and on. A peripheral rock and arrow crop fell from 1.980 to 0.892, about 55%. These values measure detail in the selected image regions.',
			scaleChart: 'Optimized build at 2,000 and 4,000 agents · p99 frame time',
			conveyorChart: 'Triangles rendered at the same wide conveyor camera',
			budget: '16.67 ms per frame · 60 fps budget',
			open: 'Open water',
			barrier: 'Solid barrier',
			workload: 'Workload and revision',
			agents: 'Agents',
			median: 'Median',
			table: 'Navigation frame times in milliseconds',
			fullDetail: 'Full detail',
			overview: 'Overview',
			percentileNote:
				'p95 and p99 are the frame times at or below which 95% and 99% of sampled frames fell.'
		}
	},
	es: {
		description:
			'Caso de estudio de Symbiosis en Unity ECS, con navegación por campos de flujo probada con 4.000 agentes, cintas simuladas por distancia y tilt shift en URP.',
		shareAlt:
			'Logotipo de Symbiosis junto a una colonia azul de microorganismos que sigue flechas verdes de un campo de flujo.',
		lead: 'Navegación compartida, cintas que siguen funcionando fuera de cámara y una imagen inspirada en el microscopio.',
		project: 'Prototipo universitario de equipo',
		role: 'Mi papel',
		roleValue: 'Programación de jugabilidad, diseño de sistemas y arte técnico',
		team: 'Equipo',
		production: 'Desarrollo',
		productionValue: 'Unos 4 meses de preproducción y 8 de producción',
		toc: 'En esta página',
		overview: {
			shortTitle: 'Introducción',
			title: 'Construir una colonia de microorganismos',
			context:
				'Symbiosis es un prototipo universitario de equipo que se quedó sin terminar. El jugador construye una colonia de microorganismos, dirige a sus organismos hacia los materiales y conecta la producción y el almacenamiento con cintas transportadoras vivas.',
			contributionTitle: 'Mi contribución',
			contribution:
				'Propuse el concepto, ayudé en la producción y fui uno de los dos programadores que trabajaron en los sistemas más complejos de Unity. Trabajé en la navegación y la fabricación de microorganismos, las cintas y los inventarios, la simulación por distancia y la animación de interfaces con tweens. El HUD de las demos muestra el número de agentes activos o el estado de los envíos por encima del efecto de escena.'
		},
		media: {
			openImage: 'Abrir imagen a tamaño completo',
			hero: {
				title: 'La colonia responde al desplazamiento de un recurso',
				caption:
					'En esta vista general sin audio, 2.000 Bluemebas se reorientan a la vez cuando cambia la posición del recurso. Las flechas verdes muestran el campo compartido entre las rocas.'
			},
			field: {
				title: 'Campo de concentración compartido',
				alt: 'Vista general de los Bluemebas azules nadando entre flechas verdes y rocas dispersas.',
				caption: 'Las flechas muestran cómo el campo de concentración compartido guía a la colonia.'
			},
			closeup: {
				title: 'El campo de flujo a escala de un organismo',
				caption:
					'La cámara se acerca a los Bluemebas mientras giran hacia el recurso desplazado. De cerca se aprecian los giros progresivos y el balanceo individual.'
			},
			obstacles: {
				title: 'Rodear la barrera continua',
				caption:
					'El campo guía a los agentes alrededor de los dos extremos del muro de roca y por los huecos entre las rocas dispersas.'
			},
			conveyor: {
				title: 'El recorrido de una cinta de amebas',
				caption:
					'Los Bluemebas llevan recursos individuales entre hongos Lipothec. Al alejar la cámara, se activan las mallas de vista general y el contador de almacenamiento sigue avanzando.'
			},
			detailed: {
				title: 'Vista cercana',
				alt: 'Una hilera de amebas azules lleva carga de colores entre dos hongos amarillos.',
				caption: 'Los transportistas recogen y entregan recursos y regresan por el carril contiguo.'
			},
			aggregate: {
				title: 'Vista general',
				alt: 'Un plano amplio muestra la ruta completa de dos carriles, transportistas más pequeños y contadores de almacenamiento.',
				caption:
					'La cámara se aleja y pasa a mallas más ligeras. El destino sigue recibiendo recursos.'
			},
			restored: {
				title: 'Vuelta al detalle',
				alt: 'Un transportista se acerca con su carga a un hongo amarillo al recuperar la vista detallada.',
				caption:
					'Al volver la cámara, los transportistas y la carga reflejan el estado actual de los envíos.'
			},
			effectOff: {
				title: 'Efecto desactivado',
				alt: 'Fotograma con detalle en el marcador de recurso, las flechas y las rocas de todo el encuadre.'
			},
			effectOn: {
				title: 'Efecto activado',
				alt: 'El mismo fotograma con el marcador de recurso nítido y las rocas del borde inferior desenfocadas.'
			},
			effectCrops: {
				title: 'Comparación anotada con recortes',
				alt: 'Dos fotogramas equivalentes con recortes del marcador enfocado y de una roca periférica, con el efecto desactivado y activado.',
				caption:
					'Los recortes aíslan una región dentro de la franja de enfoque y otra fuera de ella.'
			}
		},
		navigation: {
			shortTitle: 'Navegación',
			title: 'Un campo de flujo compartido para miles de microorganismos',
			intro:
				'Cada material tiene una cuadrícula compartida de concentración y dirección. En agua abierta, la concentración cae con la distancia a la posición exacta del recurso. Cuando hay obstáculos, el sistema rasteriza sus huellas y calcula las distancias de recorrido desde el recurso mediante una cola de prioridad. Las celdas con línea de visión despejada pueden seguir usando la distancia directa.',
			routing:
				'La validación de movimiento comprueba las celdas que atraviesa cada paso y evita los atajos diagonales por las esquinas de los obstáculos. Las tomas del portfolio usan las huellas de las rocas como celdas bloqueadas en todo el campo. Los agentes aparecen en celdas transitables y siguen el mismo campo entre rocas dispersas y alrededor de la barrera continua.',
			steering:
				'El sistema reconstruye la concentración y la dirección al cambiar los recursos o los obstáculos. Un job paralelo de Burst deriva la dirección en coordenadas del mundo a partir del gradiente de concentración. Un valor compartido de decaimiento atenúa la señal entre emisiones. Cada organismo muestrea con interpolación bilineal la dirección y la concentración en los cuatro centros de celda más cercanos y se frena al acercarse al recurso. Los giros graduales, el balanceo individual y la separación a corta distancia dan un movimiento orgánico a la colonia.',
			diagram: {
				title: 'Flujo de navegación',
				alt: 'Las distancias directas o de ruta alimentan un campo compartido. El muestreo bilineal y las consultas acotadas de vecinos guían la dirección y separación de cada agente.',
				caption:
					'La cuadrícula calcula la ruta una vez por material. Cada agente muestrea el campo y ajusta su dirección al acercarse a otros agentes.'
			},
			codeTitle: 'Muestreo bilineal y dirección',
			workTitle: 'Mantener predecible el trabajo de cada fotograma',
			work: 'Los jobs de movimiento reutilizan un hash espacial persistente que crece con la población y examinan como máximo ocho candidatos de cada región cercana. La recogida de recursos solo programa consultas físicas cuando hay objetos sueltos o vetas.',
			rendering:
				'Las demos de navegación y transporte comparten el prefab Bluemeba y sus mallas LOD. Entities Graphics elige la malla de vista general de 1.150 triángulos para planos abiertos y el modelo de 31.488 triángulos cerca de la cámara. El cambio ahorra aproximadamente el 96 % de la geometría del modelo por agente. Todos los agentes activos conservan la misma lógica de dirección y validación de obstáculos en ambos niveles de detalle.',
			batching:
				'Los shaders toon admiten instanciación con DOTS, por lo que Entities Graphics puede agrupar a los agentes que comparten malla, submalla, material y pasada. En un fotograma muestreado en Game View con 2.000 agentes, registró un lote, 22 comandos de dibujo y ocho rangos de dibujo.',
			referencesIntro:
				'El diseño combina rutas por campos compartidos, dirección directa en celdas visibles y la separación local de Reynolds.',
			references: [
				'How to RTS: introducción a los campos de flujo',
				'Elijah Emerson: Flow Field Tiles',
				'Código de separación de OpenSteer'
			]
		},
		conveyor: {
			shortTitle: 'Transporte',
			title: 'Cintas que siguen funcionando fuera de cámara',
			intro:
				'Durante la producción trabajé en resolver la simulación lejana mediante cálculos de inventario. Las cintas y los sistemas de fabricación lejanos avanzan mediante cálculos simplificados y sincronizan la presentación detallada cuando vuelve el jugador. Una cinta puede calcular cuántos recursos llegan al destino durante un intervalo y reconstruir los transportistas a partir de ese estado. La escena del portfolio reconstruye esa idea con las mecánicas y el arte del juego.',
			route:
				'Los Bluemebas recogen recursos de un hongo Lipothec, los llevan sobre la cabeza hasta el destino y regresan por un carril contiguo. En el juego, los nodos enlazados de la cinta forman la ruta y las ranuras del inventario de cada transportista guardan los recursos. La reconstrucción usa una cadencia fija de recogida, el punto de anclaje de la cabeza y los siete prefabs de recursos.',
			accounting:
				'Un reloj común gobierna toda la ruta. Cada recogida reserva espacio en el destino y el objeto se cuenta como almacenado al terminar la entrega. El reloj calcula los totales del inventario en tiempo constante, con cualquier zoom. El tiempo de viaje se expresa en intervalos de recogida y el total admitido queda limitado por las existencias del origen y la capacidad del destino.',
			presentation:
				'La cámara controla la presentación por separado. De cerca se muestran los modelos detallados y las entregas. En la vista general se usan mallas más ligeras con las mismas posiciones. Dos umbrales de zoom evitan cambios repetidos de LOD cuando la cámara se mueve despacio. Una comprobación del frustum omite la animación y la carga visual cuando la ruta queda fuera del encuadre. Un conjunto reutilizable mantiene los siete modelos de carga. Al volver al encuadre, los transportistas y los envíos se reconstruyen a partir del reloj actual.',
			diagram: {
				title: 'Inventario y presentación del transporte',
				alt: 'El reloj calcula el inventario y los envíos. La cámara omite la presentación fuera del encuadre o selecciona un nivel de detalle visible.',
				caption:
					'El inventario sigue al día fuera de pantalla. La cámara cambia el trabajo visual necesario para representarlo.'
			},
			codeTitle: 'Cálculo de la ruta en tiempo constante',
			frameTitle: 'Vista cercana, general y restaurada'
		},
		tilt: {
			shortTitle: 'Tilt shift',
			title: 'Tilt shift para una vista de microscopio',
			intro:
				'En fotografía, inclinar el objetivo gira el plano de enfoque. Desde arriba, un sujeto nítido rodeado de un primer plano y un fondo suaves puede dar la impresión de una miniatura. Symbiosis recrea ese enfoque selectivo con una franja giratoria en el espacio de pantalla. Su posición y su ángulo siguen al sujeto del plano. El ancho protege a los organismos, las flechas y las entregas de carga, y la transición suaviza progresivamente las capas de arrecife y otros elementos del entorno. Unity dibuja el HUD después del efecto para mantenerlo legible.',
			renderGraph:
				'Un Volume de URP define la intensidad, posición, ángulo y ancho de la franja, la transición y la fuerza del desenfoque. La función de Render Graph se ejecuta antes del posprocesado de URP, cuando ya están disponibles los colores opacos y transparentes. Prefiltra el color de la cámara a un cuarto del ancho y alto originales y ejecuta dos pasadas gaussianas, una horizontal y otra vertical. La distancia al borde de la franja marca el radio de muestreo.',
			composite:
				'La pasada final compone a resolución completa, mantiene el color original dentro de la franja nítida y conserva el alfa de la fuente. La nueva textura de color de cámara pasa al resto del grafo a través de UniversalResourceData.cameraColor. Si la intensidad o la fuerza del desenfoque es cero, se omiten las pasadas.',
			diagram: {
				title: 'Render Graph del efecto tilt shift',
				alt: 'El color de escena se prefiltra y se desenfoca en dos pasadas. El Volume ajusta el desenfoque y la composición. El color original nítido se combina con el desenfoque antes del posprocesado y la interfaz.',
				caption:
					'La línea discontinua lleva la imagen nítida a resolución completa directamente a la composición. Las pasadas de desenfoque trabajan a un cuarto de ancho y alto.'
			},
			codeTitle: 'Máscara de enfoque y radio de desenfoque',
			comparisonTitle: 'El mismo fotograma, con y sin tilt shift',
			comparison:
				'La cámara y el fotograma de simulación son idénticos. El marcador del recurso y las flechas cercanas siguen legibles, mientras que una roca fuera de la franja se suaviza.',
			test: 'Una prueba de píxeles renderiza un patrón de alto contraste con los assets de URP para PC y móvil. Compara el detalle en el centro y los bordes, mueve la franja para verificar que el enfoque sigue al Volume y desactiva el posprocesado de la cámara para comprobar que vuelve el detalle original.',
			references: [
				'Cambridge in Colour: inclinación del objetivo y enfoque',
				'Unity 6.3: Render Graph en URP'
			]
		},
		performance: {
			shortTitle: 'Rendimiento',
			title: 'Mediciones de rendimiento',
			method:
				'Las mediciones corresponden a fotogramas completos de una compilación Linux de producción a 1920 × 1080, con VSync desactivado. La prueba usó Unity 6000.3.21f1, Vulkan, una GeForce RTX 3070 Laptop GPU y un Intel Core i7-11800H. Se tomaron tres muestras de 20 segundos por población y mapa tras cinco segundos de calentamiento. Los recuentos corresponden a agentes ECS activos y los vídeos se capturaron a 60 fps fijos.',
			interpretation:
				'La prueba usa dos mapas, agua abierta y una barrera continua. Los vídeos del portfolio muestran el campo con rocas colisionables. Las pruebas de 4.000 agentes aumentan la densidad en la misma superficie y cumplieron el presupuesto de 16,67 ms en p99 en los tres ensayos de ambos mapas.',
			profiling:
				'Los tiempos combinan navegación, planificación de jobs y detalle de renderizado en la compilación optimizada. Los agentes de la vista general conservan la misma lógica de movimiento y validación de obstáculos.',
			conveyor:
				'Con la misma cámara general de la cinta, Game View registró 1.554.337 triángulos renderizados a máximo detalle y 974.689 en vista general, una reducción del 37,3 % en las muestras de 30 fotogramas. La captura registra la malla que usa cada transportista y comprueba el total de entregas en el último fotograma. Tras 840 fotogramas, se habían almacenado 20 objetos, ocho seguían en tránsito y ocho quedaban en origen.',
			focusMeasurement:
				'En el último par de fotogramas de tilt shift, la diferencia media de luminancia horizontal alrededor del marcador fue de 4,049 con el efecto activado y desactivado. En un recorte periférico con una roca y flechas pasó de 1,980 a 0,892, una reducción de alrededor del 55 %. Los valores miden el detalle de las regiones seleccionadas.',
			scaleChart: 'Compilación optimizada con 2.000 y 4.000 agentes · tiempo de fotograma p99',
			conveyorChart: 'Triángulos renderizados con la misma cámara general de la cinta',
			budget: '16,67 ms por fotograma · presupuesto para 60 fps',
			open: 'Agua abierta',
			barrier: 'Barrera continua',
			workload: 'Escenario y revisión',
			agents: 'Agentes',
			median: 'Mediana',
			table: 'Tiempos de fotograma de navegación en milisegundos',
			fullDetail: 'Detalle completo',
			overview: 'Vista general',
			percentileNote:
				'p95 y p99 son los tiempos de fotograma que el 95 % y el 99 % de los fotogramas muestreados, respectivamente, no superaron.'
		}
	}
};
