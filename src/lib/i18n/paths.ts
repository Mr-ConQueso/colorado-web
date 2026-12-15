import { asset, resolve } from '$app/paths';
import type { ResolvedPathname } from '$app/types';
import type { Language } from './languages';

export function localizedPath(language: Language, suffix = ''): ResolvedPathname {
	return `${resolve('/[lang=language]', { lang: language })}${suffix}` as ResolvedPathname;
}

const resumePaths = {
	en: '/cv/Nacho_Colorado_Resume_EN.pdf',
	es: '/cv/Nacho_Colorado_CV_ES.pdf'
} as const satisfies Record<Language, string>;

export function resumePath(language: Language): ResolvedPathname {
	return asset(resumePaths[language]) as ResolvedPathname;
}
