export const translations = {
	en: {
		description:
			'Unity arcade game programmed by Nacho Colorado, featuring wave systems, object pooling, progression, and a Nintendo 3DS port.',
		imageAlt: 'Crop Guardian — game artwork and project preview',
		soloTag: 'Solo Programmer',
		optimization: 'Optimization',
		lead: 'End-to-End Unity Systems and Gameplay Implementation.',
		role: 'Role',
		roleValue: 'Sole Programmer (Team Project)',
		focus: 'Focus',
		focusValue: 'Progression systems, object pooling, wave defense loops.',
		play: 'PLAY ON ITCH.IO',
		ownership: 'Complete Engineering Ownership',
		overview:
			"Crop Guardian is an arcade-style game in which players defend their crops against waves of invading aliens. As the project's sole programmer and Unity developer, I was responsible for taking the concept from design to a fully playable experience, integrating all gameplay logic and art assets.",
		progression: 'Progression & Game Loop',
		gameLoop:
			'I architected the structured wave-based levels and an endless mode. To give the game a satisfying progression loop, I developed a weapon shop and upgrade system where players spend rewards earned from defeating enemies and bosses.',
		poolingAlt: 'Diagram showing object pooling architecture',
		poolingCaption: 'Memory optimization using an Object Pooling system.',
		poolingTitle: 'Optimization via Object Pooling',
		pooling:
			'Because arcade defense games generate high volumes of projectiles, enemies, and visual effects, standard instantiation would have caused significant memory allocation spikes and garbage collection stutter. I implemented a robust object pooling system for enemies, audio sources, particle effects, and decals to reuse assets efficiently and maintain frame stability.',
		portTitle: 'Nintendo 3DS Port & Optimization Proof',
		portIntro:
			'To demonstrate the effectiveness of these memory and optimization strategies, I successfully ported Crop Guardian to the Nintendo 3DS using a specialized legacy version of Unity.',
		portDetails: 'I used the 3DS gyroscope for camera movement in addition to the joystick.'
	},
	es: {
		description:
			'Arcade en Unity programado por Nacho Colorado, con oleadas, reutilización de objetos, progresión y adaptación a Nintendo 3DS.',
		imageAlt: 'Crop Guardian — arte del juego y vista previa del proyecto',
		soloTag: 'Único programador',
		optimization: 'Optimización',
		lead: 'Implementación integral de sistemas y jugabilidad en Unity.',
		role: 'Rol',
		roleValue: 'Único programador en un proyecto de equipo',
		focus: 'Áreas clave',
		focusValue: 'Sistemas de progresión, reutilización de objetos y defensa por oleadas.',
		play: 'JUGAR EN ITCH.IO',
		ownership: 'Responsable de toda la programación',
		overview:
			'Crop Guardian es un juego arcade en el que el jugador defiende sus cultivos de oleadas de alienígenas. Como único programador y desarrollador de Unity, llevé el concepto desde el diseño hasta una versión jugable e integré toda la lógica del juego y los recursos artísticos.',
		progression: 'Progresión y bucle de juego',
		gameLoop:
			'Diseñé la arquitectura de los niveles por oleadas y del modo infinito. Para dar sentido a la progresión, desarrollé una tienda y un sistema de mejoras en el que el jugador gasta las recompensas que obtiene al derrotar enemigos y jefes.',
		poolingAlt: 'Diagrama de la arquitectura de reutilización de objetos',
		poolingCaption: 'Optimización de memoria mediante la reutilización de objetos.',
		poolingTitle: 'Optimización mediante reutilización de objetos',
		pooling:
			'Los juegos de defensa arcade generan muchos proyectiles, enemigos y efectos visuales. Instanciarlos continuamente habría provocado picos de asignación de memoria y tirones por la recolección de basura. Implementé un sistema de reutilización para enemigos, fuentes de audio, partículas y calcomanías con el que estabilicé el tiempo por fotograma.',
		portTitle: 'Adaptación a Nintendo 3DS y optimización',
		portIntro:
			'Para comprobar la eficacia de estas técnicas de gestión de memoria y optimización, adapté Crop Guardian a Nintendo 3DS con una versión anterior de Unity compatible con la consola.',
		portDetails:
			'Aproveché el giroscopio de la 3DS para controlar la cámara, además del control con el joystick.'
	}
};
