import * as publicEnv from '$env/static/public';

const settings: Partial<Record<string, string>> = publicEnv;
export const analyticsUrl = settings.PUBLIC_MATOMO_URL;
export const analyticsSiteId = settings.PUBLIC_MATOMO_SITE_ID;
export const analyticsConfigured = Boolean(analyticsUrl && analyticsSiteId);

export const analyticsCookie = 'site_analytics_optout';

export function hasDoNotTrack(): boolean {
	return navigator.doNotTrack === '1' || navigator.doNotTrack === 'yes';
}

export function hasAnalyticsOptedOut(): boolean {
	return document.cookie.split(';').some((cookie) => cookie.trim() === analyticsCookie + '=1');
}
