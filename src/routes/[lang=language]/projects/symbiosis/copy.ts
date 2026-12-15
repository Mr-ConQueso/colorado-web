export const translations = {
	en: {
		description:
			'Unity ECS case study covering flow-field navigation tested with about 2,000 entities and distance-based simulation LOD.',
		imageAlt: 'Symbiosis — project preview',
		optimization: 'Optimization',
		lead: 'ECS Simulation, AI Navigation, and Distance-based LOD.',
		role: 'Role',
		roleValue: 'Systems Programmer (Team Project)',
		focus: 'Focus',
		focusValue: 'Flow-field pathfinding, simulation architecture, rendering pipelines.',
		challengeTitle: 'The Challenge',
		challenge:
			'Supporting large numbers of moving entities in a shared simulation while keeping navigation and rendering costs manageable. The game required a colony of microorganisms to navigate environments intelligently without bottlenecking the main thread.',
		navigationTitle: 'ECS-Based Flow-Field Navigation',
		navigation:
			"My primary technical contribution was an ECS-based flow-field pathfinding system. Rather than calculating individual paths for 2,000 entities, the environment generates a vector field towards a destination, which entities sample efficiently in parallel using Unity's Job System.",
		lodTitle: 'Distance-Based Simulation LOD',
		lod: 'To further optimize performance, I implemented a system that seamlessly transitions detailed simulation mechanics (like conveyor belts and crafting interactions) into purely mathematical calculations when the player moves out of range. When the player returns, the visual state synchronizes perfectly with the background calculations.',
		system: 'System',
		entityCount: 'Entity Count'
	},
	es: {
		description:
			'Caso de estudio en Unity ECS sobre navegación con campos de flujo probada con unas 2.000 entidades y simulación por distancia.',
		imageAlt: 'Symbiosis — vista previa del proyecto',
		optimization: 'Optimización',
		lead: 'Simulación con ECS, navegación de IA y nivel de detalle según la distancia.',
		role: 'Rol',
		roleValue: 'Programador de sistemas en un proyecto de equipo',
		focus: 'Áreas clave',
		focusValue: 'Búsqueda de rutas con campos de flujo, arquitectura de simulación y renderizado.',
		challengeTitle: 'El reto',
		challenge:
			'El reto era mover muchas entidades en una simulación compartida sin que el coste de navegación y renderizado se disparara. La colonia de microorganismos debía navegar por el entorno sin bloquear el hilo principal.',
		navigationTitle: 'Navegación con campos de flujo y ECS',
		navigation:
			'Mi principal contribución técnica fue un sistema de búsqueda de rutas con campos de flujo sobre ECS. En vez de calcular rutas individuales para 2.000 entidades, se genera un campo de vectores hacia el destino que las entidades consultan en paralelo con el Job System de Unity.',
		lodTitle: 'Nivel de detalle de simulación según la distancia',
		lod: 'Para optimizar la simulación, implementé un sistema que sustituye mecanismos detallados, como las cintas transportadoras y la fabricación, por cálculos matemáticos cuando el jugador se aleja. Al volver, el estado visual se sincroniza con los cálculos realizados en segundo plano.',
		system: 'Sistema',
		entityCount: 'Número de entidades'
	}
};
