export class GitHubApiError extends Error {
	readonly status: number;

	constructor(status: number, message: string) {
		super(message);
		this.name = 'GitHubApiError';
		this.status = status;
	}
}

export function isGitHubApiUnavailable(error: unknown): error is GitHubApiError {
	return error instanceof GitHubApiError && (error.status === 403 || error.status === 429);
}

export async function fetchData(owner: string, repo: string, url: string): Promise<Response> {
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'X-GitHub-Api-Version': '2026-03-10',
	};
	if (process.env.GITHUB_PAT) headers.Authorization = 'Bearer ' + process.env.GITHUB_PAT;

	const res = await fetch(url, {
		headers,
		// Reuse the same metrics across locale/region builds and revalidate hourly.
		next: { revalidate: 3600 },
	});

	if (!res.ok) {
		const errorDetails = await res.text();
		const status = res.status;
		if (status === 403 || status === 429) {
			const isRateLimited = status === 429 || res.headers.get('x-ratelimit-remaining') === '0';
			const message = isRateLimited
				? 'GitHub API rate limit exceeded; open-source metrics are temporarily unavailable.'
				: 'GitHub API access denied; the configured token may lack repository permissions.';
			throw new GitHubApiError(status, message);
		}
		if (status === 404) throw new GitHubApiError(status, 'GitHub repository ' + owner + '/' + repo + ' not found.');
		throw new Error('Failed to fetch GitHub data: ' + status + ' - ' + errorDetails);
	}
	return res;
}
