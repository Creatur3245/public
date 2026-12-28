import { apiPlugin, getStoryblokApi, storyblokInit } from '@storyblok/react';

let initialized = false;

/**
 * Storyblok's API plugin must be registered before getStoryblokApi() is used.
 * The public delivery token is a server-side build/runtime secret; it must not
 * be prefixed with NEXT_PUBLIC_ or committed to the repository.
 */
export function hasStoryblokAccessToken(): boolean {
	return Boolean(process.env.STORYBLOK_ACCESS_TOKEN?.trim());
}

export function getStoryblokClient() {
	if (!initialized) {
		storyblokInit({
			accessToken: process.env.STORYBLOK_ACCESS_TOKEN ?? '',
			use: [apiPlugin],
		});
		initialized = true;
	}

	return getStoryblokApi();
}
