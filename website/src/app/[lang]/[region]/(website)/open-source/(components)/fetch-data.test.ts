import { fetchData, GitHubApiError, isGitHubApiUnavailable } from './fetch-data';

describe('GitHub metrics fetch policy', () => {
	afterEach(() => {
		jest.restoreAllMocks();
		delete process.env.GITHUB_PAT;
	});

	test('uses hourly Next fetch caching', async () => {
		const response = { ok: true, headers: new Headers() } as Response;
		const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue(response);
		await fetchData('owner', 'repo', 'https://api.github.com/repos/owner/repo');
		expect(fetchMock).toHaveBeenCalledWith(
			'https://api.github.com/repos/owner/repo',
			expect.objectContaining({ next: { revalidate: 3600 } }),
		);
	});

	test('classifies exhausted quota as an unavailable GitHub API response', async () => {
		const response = {
			ok: false,
			status: 403,
			headers: new Headers({ 'x-ratelimit-remaining': '0' }),
			text: async () => 'rate limit',
		} as unknown as Response;
		jest.spyOn(global, 'fetch').mockResolvedValue(response);
		let caught: unknown;
		try {
			await fetchData('owner', 'repo', 'https://api.github.com/repos/owner/repo');
		} catch (error) {
			caught = error;
		}
		expect(caught).toBeInstanceOf(GitHubApiError);
		expect(isGitHubApiUnavailable(caught)).toBe(true);
	});

	test('distinguishes permission denial from exhausted quota', async () => {
		const response = {
			ok: false,
			status: 403,
			headers: new Headers({ 'x-ratelimit-remaining': '42' }),
			text: async () => 'forbidden',
		} as unknown as Response;
		jest.spyOn(global, 'fetch').mockResolvedValue(response);
		await expect(fetchData('owner', 'repo', 'https://api.github.com/repos/owner/repo')).rejects.toThrow(
			'GitHub API access denied',
		);
	});
});
