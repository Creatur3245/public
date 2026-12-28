import { fetchData, isGitHubApiUnavailable } from './fetch-data';

const owner = 'socialincome-san';
const repo = 'public';

export async function getStarCount(): Promise<{ totalStars: number | null; newStars: null }> {
	try {
		const repoUrl = 'https://api.github.com/repos/' + owner + '/' + repo;
		const response = await fetchData(owner, repo, repoUrl);
		const repoData = await response.json();
		// GitHub restricted the stargazers-list endpoint in July 2026 to admins
		// and collaborators. Public repository metadata still provides totalStars.
		return { totalStars: repoData.stargazers_count, newStars: null };
	} catch (error) {
		if (isGitHubApiUnavailable(error)) {
			console.warn('GitHub star metrics unavailable:', error.message);
			return { totalStars: null, newStars: null };
		}
		throw error;
	}
}
