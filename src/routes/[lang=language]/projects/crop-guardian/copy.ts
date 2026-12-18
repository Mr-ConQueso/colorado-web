export const translations = {
	en: {
		description:
			'Nacho Colorado was the sole programmer on Crop Guardian, a Unity arcade game about defending a field from waves of aliens.',
		imageAlt: 'Crop Guardian game artwork and gameplay preview',
		soloTag: 'Sole programmer',
		lead: 'An arcade defense game built in Unity.',
		role: 'Role',
		roleValue: 'Sole programmer and Unity developer',
		art: 'Team art',
		artists: 'PaoloDary and Raulsito',
		play: 'Play the prototype on itch.io',
		overviewTitle: 'From prototype to a complete run',
		overview:
			'Crop Guardian was my first team game. I integrated the pixel art and built the aiming, enemy movement, waves, interface, audio, effects, and bosses. The Unity 6.3 update adds three campaign levels across two arenas and restores the Endless run loop.',
		wavesTitle: 'Waves and enemy reuse',
		waves:
			'Campaign encounters follow a fixed wave schedule. Endless mode increases the spawn pressure and alternates the Bone Marauder and the Hive Lord. Ground enemies use baked navigation, while flyers move directly towards the crop plot.',
		waveFlow: [
			'Wave definition',
			'Rent and configure an enemy',
			'Defeat or crop contact',
			'Advance the wave or show results'
		],
		pooling:
			'A pooled enemy receives fresh health, visuals, navigation, and a defeat callback each time it spawns. On defeat, it disables further damage before notifying the wave controller and returning to the pool. Audio emitters use a separate pool.',
		progressionTitle: 'Rewards that carry across modes',
		progression:
			'Defeating an alien adds coins to the current run. A wave clear or a normal run exit banks them in the shared wallet. Buying a weapon or an upgrade updates its tier and the balance in the same versioned JSON save.',
		rewardFlow: [
			'Defeat reward',
			'Pending run coins',
			'Bank at a wave clear or exit',
			'Purchase and save'
		],
		browserTitle: 'Browser and mobile controls',
		browser:
			'The Web build uses shared action bindings for keyboard, mouse, and gamepad. The mobile layout adds drag aiming and separate touch controls for firing, zooming, weapon switching, and pause. The run pauses when the browser loses focus.',
		leaderboard:
			'The optional Endless leaderboard uses anonymous Unity Authentication and Unity Gaming Services. It submits a completed run’s score, while local play and progression use a device save.',
		cloudLink: 'Unity Cloud Leaderboards documentation',
		enemyCode: 'View the enemy defeat code',
		rewardCode: 'View the purchase code',
		videoLabel: 'Crop Guardian Unity 6.3 gameplay reel',
		videoCaption: 'Development footage of the campaign, Endless mode, and the weapon shop.',
		captures: [
			'Fighting an alien in the original field',
			'The Hive Lord in the Infested Field',
			'The equipped Short Shotgun with both upgrades',
			'Campaign clear and rewards',
			'Endless run results',
			'Landscape touch controls in Chromium’s phone emulation'
		],
		performanceTitle: 'Performance on the recording laptop',
		performance:
			'I ran the same seeded encounter on both arenas at 1440 × 1080 on an i7-11800H with Intel UHD graphics. With 24 enemies and a 60 fps cap, the median frame interval was 16.67 ms. Across three four-second samples per arena, the 95th percentile ranged from 16.67 to 18.28 ms. Each arena created 24 pooled enemies for the encounter.'
	},
	es: {
		description:
			'Nacho Colorado fue el único programador de Crop Guardian, un arcade en Unity sobre la defensa de un campo frente a oleadas de alienígenas.',
		imageAlt: 'Arte de Crop Guardian y vista previa del juego',
		soloTag: 'Único programador',
		lead: 'Un arcade de defensa desarrollado en Unity.',
		role: 'Rol',
		roleValue: 'Único programador y desarrollador en Unity',
		art: 'Arte del equipo',
		artists: 'PaoloDary y Raulsito',
		play: 'Jugar al prototipo en itch.io',
		overviewTitle: 'Del prototipo a una partida completa',
		overview:
			'Crop Guardian fue mi primer juego en equipo. Integré el pixel art y programé el apuntado, el movimiento de los enemigos, las oleadas, la interfaz, el audio, los efectos y los jefes. La actualización a Unity 6.3 añade tres niveles de campaña en dos escenarios y recupera el ciclo de partida del modo infinito.',
		wavesTitle: 'Oleadas y reutilización de enemigos',
		waves:
			'La campaña sigue una secuencia fija de oleadas. El modo infinito aumenta la frecuencia de aparición y alterna al Bone Marauder y al Hive Lord. Los enemigos terrestres usan la malla de navegación y los voladores se dirigen directamente a los cultivos.',
		waveFlow: [
			'Definición de la oleada',
			'Obtener y configurar un enemigo',
			'Derrota o llegada al cultivo',
			'Avanzar de oleada o mostrar resultados'
		],
		pooling:
			'Al reaparecer, cada enemigo recibe salud, gráficos, navegación y una función de derrota nuevos. Al ser derrotado, deja de recibir daño, avisa al controlador de oleadas y vuelve a la reserva. Los emisores de audio se reutilizan por separado.',
		progressionTitle: 'Recompensas compartidas entre modos',
		progression:
			'Cada enemigo derrotado suma monedas a la partida. Al superar una oleada o salir normalmente, las monedas pasan al saldo compartido. Al comprar un arma o una mejora, el nivel del arma y el saldo se guardan juntos en un perfil JSON versionado.',
		rewardFlow: [
			'Recompensa por derrota',
			'Monedas de la partida',
			'Ingresar al superar una oleada o salir',
			'Comprar y guardar'
		],
		browserTitle: 'Controles de navegador y móvil',
		browser:
			'La versión web comparte acciones para teclado, ratón y mando. En móvil se puede arrastrar para apuntar y usar controles táctiles separados para disparar, hacer zoom, cambiar de arma y pausar. La partida se pausa si el navegador pierde el foco.',
		leaderboard:
			'La clasificación opcional del modo infinito usa autenticación anónima y Unity Gaming Services. Envía la puntuación de una partida terminada. La partida local y la progresión se guardan en el dispositivo.',
		cloudLink: 'Documentación de Unity Cloud Leaderboards',
		enemyCode: 'Ver el código de derrota de un enemigo',
		rewardCode: 'Ver el código de compra',
		videoLabel: 'Vídeo de Crop Guardian en Unity 6.3',
		videoCaption: 'Captura de desarrollo de la campaña, el modo infinito y la tienda de armas.',
		captures: [
			'Combate contra un alienígena en el campo original',
			'El Hive Lord en el campo infestado',
			'La escopeta corta equipada con las dos mejoras',
			'Campaña completada y recompensas',
			'Resultados de una partida en modo infinito',
			'Controles táctiles en horizontal con la emulación móvil de Chromium'
		],
		performanceTitle: 'Rendimiento en el portátil de grabación',
		performance:
			'Ejecuté el mismo encuentro con semilla fija en ambos escenarios a 1440 × 1080 en un i7-11800H con gráficos Intel UHD. Con 24 enemigos y un límite de 60 fps, la mediana del intervalo entre fotogramas fue de 16,67 ms. En tres muestras de cuatro segundos por escenario, el percentil 95 osciló entre 16,67 y 18,28 ms. Cada escenario creó 24 enemigos en la reserva para el encuentro.'
	}
};
