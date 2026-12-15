export const languages = ['en', 'es'] as const;
export type Language = (typeof languages)[number];

export const defaultLanguage: Language = 'en';

export const languageNames = { en: 'English', es: 'Español' } satisfies Record<Language, string>;
const storageKey = 'portfolio-language';

export function isLanguage(value: string | undefined): value is Language {
	return value === 'en' || value === 'es';
}

export function languageFromPath(pathname: string): Language {
	const prefix = pathname.split('/')[1];
	return isLanguage(prefix) ? prefix : defaultLanguage;
}

export function pathWithoutLanguage(pathname: string): string {
	const segments = pathname.split('/');
	return isLanguage(segments[1]) ? segments.slice(2).join('/') : '';
}

export function preferredLanguage(): Language {
	try {
		const saved = window.localStorage.getItem(storageKey);
		if (saved && isLanguage(saved)) return saved;
	} catch {
		// Browser preferences still work when storage is disabled.
	}

	for (const tag of navigator.languages?.length ? navigator.languages : [navigator.language]) {
		const language = tag?.split('-')[0].toLowerCase();
		if (language && isLanguage(language)) return language;
	}

	return defaultLanguage;
}

export function saveLanguage(language: Language): void {
	try {
		window.localStorage.setItem(storageKey, language);
	} catch {
		// The language remains available at its own URL without storage.
	}
}
