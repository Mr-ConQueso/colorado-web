export const translations = {
	en: {
		description:
			'I was the sole programmer on Crop Guardian, a Unity arcade shooter with pooled alien enemies, a three-level campaign, Endless mode, and persistent weapon upgrades.',
		shareAlt: 'Crop Guardian logo beside the winged Hive Lord and a first-person shotgun',
		project: 'Arcade shooter',
		lead: 'Defend a crop plot against waves of aliens, then spend your earnings on the next run.',
		role: 'Role',
		roleValue: 'Sole programmer and Unity developer',
		art: 'Pixel art',
		artists: 'PaoloDary and Raulsito',
		platform: 'Platform',
		play: 'Play on itch.io',
		technologies: 'Technologies',
		toc: 'On this page',
		overview: {
			shortTitle: 'Overview',
			title: 'From the first shot to the next run',
			context:
				'Crop Guardian was my first team game. You defend a patch of crops from a fixed first-person position, aiming and reloading as enemies close in. A run ends if an alien reaches the plot.',
			contributionTitle: 'My contribution',
			contribution:
				'I built the game in Unity, from aiming, firing and reloading through enemy AI, bosses, waves and results. I programmed the menus, weapon shop, save data, browser inputs and optional leaderboard. I integrated PaoloDary and Raulsito’s pixel art, weapon animations and effects into the scenes and hooked up gameplay cues for shots, hits and reloads.'
		},
		waves: {
			shortTitle: 'Waves and AI',
			title: 'One wave system for two arenas',
			campaign:
				'The Unity 6.3 update brings the three campaign levels and Endless mode into the same wave system. The campaign introduces ground enemies on Farm Field, then the Bone Marauder. The final level moves to Infested Field, with its own navigation and the flying Hive Lord. Endless stays on Farm Field, raises the defeat thresholds as you progress, and alternates the two bosses.',
			navigation:
				'Ground enemies follow a baked NavMesh around the terrain. Flyers head directly toward the crops. Each spawn rents the shared enemy prefab and sets its role, target, visuals, health and defeat callback. Reuse resets the animator and switches the movement behavior for that role.',
			defeat:
				'On defeat, the enemy marks itself inactive for gameplay before calling the wave controller. That guard keeps repeated hits from paying out twice. The controller counts the defeat toward the wave, and the enemy goes back into the pool. Reaching the crop plot ends the run and banks the earnings.',
			codeTitle: 'Guarding a defeat before returning the enemy',
			diagram: {
				title: 'Enemy lifecycle',
				caption:
					'Defeats feed wave progression and return enemies to the pool. Crop contact ends the run.',
				alt: 'A wave rents an enemy that follows ground navigation or flies. A defeat awards points and coins once before updating the wave and returning the enemy to the pool. Crop contact ends the run and banks earnings.'
			},
			audioTitle: 'Audio and hit feedback',
			audio:
				'I used a separate pool for sound emitters so gameplay audio can play and release its own sources independently of enemy lifetimes. Firing instantiates a shot trail and spawns hit particles on impact. The hit prefab also contains a decal, and Infested Field has its own visible spawn holes.'
		},
		progression: {
			shortTitle: 'Progression',
			title: 'Coins, weapons and a shared save',
			rewards:
				'Each defeat adds coins to the current run. Clearing a wave or leaving the run normally banks them in the same wallet in Campaign and Endless. The results show the wave, score, elapsed time and earnings. Clearing campaign levels also unlocks the next encounter.',
			shop: 'The shop supports five weapons and uses ownership, upgrade tier and balance to determine which purchases are available. You can spend your earnings on a weapon or its damage and magazine upgrades, equip it, then use it in the next run.',
			save: 'I stored the wallet, weapon tiers, equipped weapon, level progress, settings and local Endless records in a versioned JSON profile in PlayerPrefs. The store keeps the previous snapshot for recovery. The legacy settings import carries over master volume from the older settings file.',
			codeTitle: 'Updating the balance and tier together',
			diagram: {
				title: 'From defeat to saved equipment',
				caption:
					'The shop validates a purchase before applying it and saving the updated profile as one snapshot.',
				alt: 'A defeat generates pending coins. A wave clear or normal run exit banks them in the shared wallet. The shop checks ownership, tier and balance, then saves the updated balance and weapon tier in the profile.'
			},
			resultsTitle: 'Campaign and Endless results'
		},
		browser: {
			shortTitle: 'Web and controls',
			title: 'Browser controls and online scores',
			controls:
				'Keyboard and mouse, gamepad and touch all use the same gameplay actions. In landscape touch mode you drag to aim, with separate controls for fire, zoom, weapon switching and pause. Losing browser focus pauses the run so it can resume after a tab switch or an interrupted gesture. Supported touch devices and gamepads can also receive a short recoil pulse.',
			verification:
				'The local Chromium WebGL check covered firing, pause and settings after reload. The touch layout shown here was captured in Chromium’s phone emulation, and feedback calls were checked with simulated input.',
			leaderboardTitle: 'Optional Endless leaderboard',
			leaderboard:
				'Endless saves the result locally. From the results screen, a player can opt into anonymous Unity Authentication and submit the completed run to Unity Gaming Services. The board uses client-reported scores. A two-point run was submitted and read back in staging using the development player.'
		},
		performance: {
			shortTitle: 'Performance',
			title: 'Measuring enemy reuse and frame pacing',
			method:
				'I profiled a Unity 6.3 Linux development player on a Core i7-11800H with Intel UHD graphics and OpenGL, at 1440 × 1080 with VSync off and a 60 fps cap. Both arenas used seed 37271 and 24 enemies, split evenly between ground and flying roles. The test returned and rented the enemies every two seconds. Each arena had a four-second warm-up followed by three four-second samples.',
			farm: 'Farm Field',
			infested: 'Infested Field',
			sample: 'Sample',
			frames: 'Frames',
			timingChart: '99th-percentile frame interval by sample',
			reference: '16.67 ms target interval at 60 fps',
			reuseChart: 'Pool reuses at the end of sampling',
			table: 'Frame intervals and GC allocations by sample',
			gc: 'Median GC (bytes/frame)',
			arena: 'Arena',
			reuseNote:
				'Each arena created 24 pooled enemies. Farm Field recorded 192 reuses and Infested Field recorded 194. The Infested Field count includes normal spawns before the test took over.',
			timingNote:
				'The median frame interval was 16.67 ms in all six samples. The largest p99 was 30.24 ms in Farm Field’s third sample. Unity-tracked allocated memory peaked at 150.4 MiB.',
			sampleNote:
				'Frame intervals include pacing under the cap, and GC allocations include the test harness. These figures describe the test workload on this laptop.'
		},
		media: {
			openImage: 'Open full-size image',
			openGif: 'Open GIF',
			reel: {
				title: 'Crop Guardian gameplay reel',
				caption:
					'Endless defense, the Hive Lord fight, a campaign clear and a shotgun upgrade in action. Recorded in scripted scenarios in a Linux development build, with game audio and English and Spanish captions.'
			},
			farm: {
				title: 'Defending Farm Field',
				caption: 'A shotgun blast stops an alien as it approaches the crops.'
			},
			hive: {
				title: 'The Hive Lord',
				caption: 'The winged boss closes in during the final wave on Infested Field.'
			},
			upgrade: {
				title: 'Buying and equipping an upgrade',
				caption:
					'Earned coins go into the shotgun and its upgrades, then the weapon is equipped for the next run.'
			},
			campaign: {
				title: 'Campaign clear',
				alt: 'Campaign clear screen showing wave, score, duration and earned coins.',
				caption: 'The campaign clear screen summarizes the run and its payout.'
			},
			endless: {
				title: 'Endless results',
				alt: 'Endless results screen showing the run score, wave, elapsed time and coins.',
				caption: 'The Endless summary shows the run score and offers optional online submission.'
			},
			touch: {
				title: 'Landscape touch layout',
				alt: 'On-screen fire, zoom, pause and weapon controls around the touch aiming area.',
				caption: 'Landscape controls captured in Chromium’s mobile emulation.'
			}
		}
	},
	es: {
		description:
			'Fui el único programador de Crop Guardian, un arcade en Unity con reutilización de enemigos, tres niveles de campaña, modo infinito y mejoras de armas persistentes.',
		shareAlt:
			'Logotipo de Crop Guardian junto al Hive Lord alado y una escopeta en primera persona',
		project: 'Arcade de disparos',
		lead: 'Defiende un cultivo de oleadas alienígenas y gasta tus ganancias para la siguiente partida.',
		role: 'Rol',
		roleValue: 'Único programador y desarrollador en Unity',
		art: 'Pixel art',
		artists: 'PaoloDary y Raulsito',
		platform: 'Plataforma',
		play: 'Jugar en itch.io',
		technologies: 'Tecnologías',
		toc: 'En esta página',
		overview: {
			shortTitle: 'Resumen',
			title: 'Del primer disparo a la siguiente partida',
			context:
				'Crop Guardian fue mi primer juego en equipo. Defiendes una parcela desde una posición fija en primera persona, apuntando y recargando mientras se acercan los enemigos. La partida termina si un alienígena alcanza el cultivo.',
			contributionTitle: 'Mi aportación',
			contribution:
				'Desarrollé el juego en Unity, desde el apuntado, el disparo y la recarga hasta la IA, los jefes, las oleadas y los resultados. Programé los menús, la tienda de armas, el guardado, los controles de navegador y la clasificación opcional. Integré el pixel art de PaoloDary y Raulsito, las animaciones de las armas y los efectos en las escenas, y conecté el audio con los disparos, los impactos y las recargas.'
		},
		waves: {
			shortTitle: 'Oleadas e IA',
			title: 'Un sistema de oleadas para dos escenarios',
			campaign:
				'La actualización a Unity 6.3 reúne los tres niveles de campaña y el modo infinito en un sistema de oleadas común. La campaña presenta primero a los enemigos terrestres en el campo original y después al Bone Marauder. El último nivel se traslada al campo infestado, con su propia navegación y el Hive Lord volador. El modo infinito se desarrolla en el campo original, aumenta el número de bajas necesarias para avanzar y alterna ambos jefes.',
			navigation:
				'Los enemigos terrestres rodean el terreno mediante una malla de navegación precalculada. Los voladores van directamente hacia el cultivo. En cada aparición, el sistema toma una instancia del prefab compartido y le asigna su función, objetivo, aspecto, salud y función de derrota. La reutilización reinicia el animador y ajusta el movimiento a la nueva función.',
			defeat:
				'Al ser derrotado, el enemigo se marca como inactivo antes de avisar al controlador de oleadas. Así se evita pagar dos veces por impactos repetidos. El controlador suma la baja a la oleada y el enemigo vuelve a la reserva. Si alcanza el cultivo, la partida termina y se ingresan las ganancias.',
			codeTitle: 'Registrar una sola derrota antes de devolver el enemigo',
			diagram: {
				title: 'Ciclo de vida del enemigo',
				caption:
					'Las derrotas hacen avanzar la oleada y devuelven enemigos a la reserva. Llegar al cultivo termina la partida.',
				alt: 'La oleada toma un enemigo que navega por tierra o vuela. Una derrota da puntos y monedas una sola vez, actualiza la oleada y devuelve al enemigo a la reserva. Llegar al cultivo termina la partida e ingresa las ganancias.'
			},
			audioTitle: 'Audio y efectos de impacto',
			audio:
				'Usé una reserva separada de emisores de audio, de modo que el sonido pueda reproducirse y liberar sus fuentes independientemente de los enemigos. Cada disparo crea una estela y, al impactar, genera partículas. El prefab de impacto también contiene un decal, y el campo infestado tiene sus propios agujeros de aparición visibles.'
		},
		progression: {
			shortTitle: 'Progresión',
			title: 'Monedas, armas y un guardado compartido',
			rewards:
				'Cada enemigo derrotado suma monedas a la partida. Al superar una oleada o salir normalmente, se ingresan en el mismo saldo para campaña y modo infinito. Los resultados muestran la oleada, la puntuación, el tiempo y las ganancias. Superar un nivel de campaña desbloquea el siguiente encuentro.',
			shop: 'La tienda ofrece cinco armas y comprueba cuáles tienes, su nivel de mejora y tu saldo antes de permitir una compra. Puedes gastar las ganancias en un arma o en mejoras de daño y cargador, equiparla y probarla en la siguiente partida.',
			save: 'Guardé el saldo, las mejoras, el arma equipada, el progreso de campaña, los ajustes y los récords locales en un perfil JSON versionado dentro de PlayerPrefs. El sistema conserva una copia anterior para recuperarla. La importación de ajustes antiguos recupera el volumen general del archivo de configuración anterior.',
			codeTitle: 'Actualizar el saldo y el nivel en la misma compra',
			diagram: {
				title: 'De la derrota al arma guardada',
				caption:
					'La tienda valida la compra antes de aplicarla y guarda el perfil actualizado en una sola operación.',
				alt: 'Una derrota genera monedas pendientes. Al completar una oleada o salir normalmente, se ingresan en el saldo compartido. La tienda comprueba propiedad, nivel y saldo y guarda el saldo y el nivel actualizados en el perfil.'
			},
			resultsTitle: 'Resultados de campaña y modo infinito'
		},
		browser: {
			shortTitle: 'Web y controles',
			title: 'Controles de navegador y puntuaciones en línea',
			controls:
				'El teclado y ratón, el mando y la pantalla táctil comparten las mismas acciones. En modo táctil horizontal, se arrastra para apuntar y hay botones separados para disparar, hacer zoom, cambiar de arma y pausar. Si el navegador pierde el foco, el juego se pausa y permite continuar tras cambiar de pestaña o interrumpir un gesto. Los dispositivos táctiles y mandos compatibles también pueden recibir una vibración breve al disparar.',
			verification:
				'En la prueba local con WebGL en Chromium comprobé el disparo, la pausa y la recuperación de los ajustes al recargar. La interfaz táctil que se muestra aquí se capturó en la emulación de teléfono de Chromium, y las llamadas de vibración se comprobaron con entradas simuladas.',
			leaderboardTitle: 'Clasificación opcional del modo infinito',
			leaderboard:
				'El modo infinito guarda el resultado localmente. Desde la pantalla de resultados, el jugador puede autenticarse de forma anónima con Unity Authentication y enviar su puntuación a Unity Gaming Services. La clasificación recibe la puntuación del cliente. Envié una partida de dos puntos desde la versión de desarrollo y comprobé el resultado en el entorno de pruebas.'
		},
		performance: {
			shortTitle: 'Rendimiento',
			title: 'Reutilización de enemigos y cadencia de fotogramas',
			method:
				'Medí una versión de desarrollo para Linux con Unity 6.3 en un Core i7-11800H con gráficos Intel UHD y OpenGL, a 1440 × 1080, sin VSync y con un límite de 60 FPS. Usé la semilla 37271 y 24 enemigos en ambos escenarios, con el mismo número de terrestres y voladores. La prueba devolvía y tomaba los enemigos de la reserva cada dos segundos. Cada escenario tuvo cuatro segundos de calentamiento y tres muestras de cuatro segundos.',
			farm: 'Campo original',
			infested: 'Campo infestado',
			sample: 'Muestra',
			frames: 'Fotogramas',
			timingChart: 'Percentil 99 del intervalo entre fotogramas por muestra',
			reference: 'Intervalo objetivo de 16,67 ms a 60 FPS',
			reuseChart: 'Reutilizaciones al finalizar la medición',
			table: 'Intervalos y asignaciones de GC por muestra',
			gc: 'Mediana GC (bytes/fotograma)',
			arena: 'Escenario',
			reuseNote:
				'Cada escenario creó 24 enemigos en la reserva. El campo original registró 192 reutilizaciones y el campo infestado, 194. El recuento del campo infestado incluye las apariciones normales anteriores al inicio de la prueba.',
			timingNote:
				'La mediana del intervalo entre fotogramas fue de 16,67 ms en las seis muestras. El p99 más alto fue de 30,24 ms en la tercera muestra del campo original. La memoria asignada que registró Unity alcanzó un máximo de 150,4 MiB.',
			sampleNote:
				'Los intervalos incluyen la espera impuesta por el límite de FPS y las asignaciones de GC incluyen el código de la prueba. Las cifras corresponden a esta carga de trabajo en ese portátil.'
		},
		media: {
			openImage: 'Abrir imagen a tamaño completo',
			openGif: 'Abrir GIF',
			reel: {
				title: 'Vídeo de Crop Guardian',
				caption:
					'Defensa en modo infinito, combate contra el Hive Lord, final de campaña y una mejora de escopeta en acción. Grabado en escenarios preparados con una versión de desarrollo para Linux, con audio del juego y subtítulos en inglés y español.'
			},
			farm: {
				title: 'Defensa del campo original',
				caption: 'Un disparo de escopeta detiene a un alienígena que se acerca al cultivo.'
			},
			hive: {
				title: 'El Hive Lord',
				caption: 'El jefe alado se acerca en la última oleada del campo infestado.'
			},
			upgrade: {
				title: 'Comprar y equipar una mejora',
				caption:
					'Las monedas se gastan en la escopeta y sus mejoras, y el arma queda equipada para la siguiente partida.'
			},
			campaign: {
				title: 'Campaña completada',
				alt: 'Pantalla de victoria con oleada, puntuación, duración y monedas ganadas.',
				caption: 'La pantalla de victoria resume la partida y su recompensa.'
			},
			endless: {
				title: 'Resultados del modo infinito',
				alt: 'Pantalla de resultados con la puntuación, la oleada, el tiempo y las monedas.',
				caption:
					'El resumen del modo infinito muestra la puntuación y permite enviarla a la clasificación en línea.'
			},
			touch: {
				title: 'Controles táctiles en horizontal',
				alt: 'Controles en pantalla para disparar, hacer zoom, pausar y cambiar de arma en torno a la zona de apuntado.',
				caption: 'Controles en horizontal capturados con la emulación móvil de Chromium.'
			}
		}
	}
};
