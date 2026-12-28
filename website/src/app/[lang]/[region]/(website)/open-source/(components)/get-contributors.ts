import { fetchData, isGitHubApiUnavailable } from './fetch-data';

const owner = 'socialincome-san';
const repo = 'public';

interface Contributor {
	id: number;
	name: string;
	commits: number;
	avatarUrl: string;
}

interface GitHubContributor {
	id: number;
	login: string;
	avatar_url: string;
	contributions: number;
}

export async function getContributors(): Promise<Contributor[] | null> {
	try {
		const url = 'https://api.github.com/repos/' + owner + '/' + repo + '/contributors';
		const response = await fetchData(owner, repo, url);
		const contributors: GitHubContributor[] = await response.json();
		if (!Array.isArray(contributors)) throw new Error('Expected contributors to be an array.');
		return contributors
			.map((contributor) => ({
				id: contributor.id,
				name: contributor.login,
				commits: contributor.contributions,
				avatarUrl: contributor.avatar_url,
			}))
			.sort((a, b) => b.commits - a.commits);
	} catch (error) {
		if (isGitHubApiUnavailable(error)) {
			console.warn('GitHub contributor metrics unavailable:', error.message);
			return null;
		}
		throw error;
	}
}
