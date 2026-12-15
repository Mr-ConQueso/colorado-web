import type { MediaAsset } from '$lib/components/ProjectMedia.svelte';
import type { Language } from '$lib/i18n/languages';

export const featuredProjects = [
	'symbiosis',
	'mouse-game',
	'crop-guardian',
	'modding',
	'hextrek'
] as const;

type FeaturedProject = (typeof featuredProjects)[number];

export const projectCardColors = {
	symbiosis: { top: '#1ad8a2', bottom: '#087556' },
	'mouse-game': { top: '#ff2d75', bottom: '#991040' },
	'crop-guardian': { top: '#edbb00', bottom: '#874900' },
	modding: { top: '#7c3be8', bottom: '#3e1891' },
	hextrek: { top: '#3855ff', bottom: '#1527a0' }
} satisfies Record<FeaturedProject, { top: string; bottom: string }>;

export function projectCards(language: Language) {
	const cards = {
		modding: {
			name: language === 'es' ? 'Modding de Minecraft' : 'Minecraft Modding',
			logoSrc: '',
			characterSrc: '/images/projects/modding/Horse.png',
			tags: ['JAVA', 'NEOFORGE', 'MODDING'],
			description:
				language === 'es'
					? 'Un mod de Minecraft Java con navegación a caballo e interfaz integradas en una red de caminos.'
					: 'Minecraft Java mod integrating assisted horseback navigation and UI into an existing road network.',
			tagBgColor: '#d5b8ff',
			tagTextColor: '#2b0060',
			buttonBgColor: '#4e21ab',
			buttonLink: '/projects/modding'
		},
		'mouse-game': {
			name: 'Mouse Game',
			logoSrc: '',
			characterSrc: '/images/projects/mouse-game/Mouse.png',
			tags:
				language === 'es'
					? ['MÁQUINAS DE ESTADOS', 'IA', 'ARCADE']
					: ['STATE MACHINES', 'AI', 'ARCADE'],
			description:
				language === 'es'
					? 'Arcade 3D con IA de máquinas de estados, navegación con NavMesh y recogida de objetos.'
					: 'Fast-paced 3D arcade gameplay featuring state machine AI, NavMesh traversal, and object collection loops.',
			tagBgColor: '#ffb8d2',
			tagTextColor: '#50001c',
			buttonBgColor: '#a81143',
			buttonLink: '/projects/mouse-game'
		},
		'crop-guardian': {
			name: 'Crop Guardian',
			logoSrc: '/images/projects/crop-guardian/Logo.png',
			characterSrc: '/images/projects/crop-guardian/BoneMarauder.png',
			tags:
				language === 'es'
					? ['OPTIMIZACIÓN', 'ÚNICO PROGRAMADOR', 'NINTENDO 3DS']
					: ['OPTIMIZATION', 'SOLO', 'NINTENDO 3DS'],
			description:
				language === 'es'
					? 'Único programador de los sistemas de oleadas, progresión y reutilización de objetos.'
					: 'End-to-end solo programming implementation covering object pooling, wave systems, and progression.',
			tagBgColor: '#fce476',
			tagTextColor: '#5e3700',
			buttonBgColor: '#a75d00',
			buttonLink: '/projects/crop-guardian'
		},
		symbiosis: {
			name: 'Symbiosis',
			logoSrc: '/images/projects/symbiosis/Logo.png',
			characterSrc: '',
			tags: language === 'es' ? ['OPTIMIZACIÓN', 'DOTS', 'ECS'] : ['OPTIMIZATION', 'DOTS', 'ECS'],
			description:
				language === 'es'
					? 'Campos de flujo con ECS probados con 4.000 agentes y simulación de cintas por distancia.'
					: 'Shared flow-field navigation benchmarked at 4,000 ECS agents, with distance-based conveyor simulation.',
			tagBgColor: '#a2f3dc',
			tagTextColor: '#01402e',
			buttonBgColor: '#0a8260',
			buttonLink: '/projects/symbiosis'
		},
		hextrek: {
			name: 'HexTrek',
			logoSrc: '',
			characterSrc: '',
			tags: ['REACT NATIVE', 'H3', language === 'es' ? 'MÓVIL' : 'MOBILE'],
			description:
				language === 'es'
					? 'Aplicación de exploración que registra los desplazamientos en una cuadrícula hexagonal local.'
					: 'A privacy-first exploration app tracking real-world movements on a local hexagonal grid.',
			tagBgColor: '#b8c8ff',
			tagTextColor: '#091452',
			buttonBgColor: '#1d31b8',
			buttonLink: '/projects/hextrek'
		}
	} satisfies Record<
		FeaturedProject,
		{
			name: string;
			logoSrc?: string;
			characterSrc?: string;
			tags: string[];
			description: string;
			tagBgColor: string;
			tagTextColor: string;
			buttonBgColor: string;
			buttonLink: `/projects/${FeaturedProject}`;
		}
	>;
	return featuredProjects.map((id) => {
		const { top, bottom } = projectCardColors[id];
		return { id, ...cards[id], bgGradient: `linear-gradient(180deg, ${top} 0%, ${bottom} 100%)` };
	});
}

export const evidence: {
	mouseGame: { gameplay?: MediaAsset; navigation?: MediaAsset };
	cropGuardian: { port?: MediaAsset };
	modding: { gameplay?: MediaAsset; hud?: MediaAsset; releaseUrl?: `https://${string}` };
	hextrek: { demo?: MediaAsset; apkUrl?: `https://${string}` };
	maskedApproval: { gameplay?: MediaAsset };
} = {
	mouseGame: {},
	cropGuardian: {},
	modding: {},
	hextrek: {},
	maskedApproval: {}
};
