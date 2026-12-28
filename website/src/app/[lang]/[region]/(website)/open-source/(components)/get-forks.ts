import { fetchData, isGitHubApiUnavailable } from './fetch-data';

const owner = 'socialincome-san';
const repo = 'public';

interface GitHubFork {
	id: number;
	created_at: string;
}

export async function getForkCount(): Promise<{ totalForks: number | null; newForks: number | null }> {
	let totalForks: number;
	try {
		const repoUrl = 'https://api.github.com/repos/' + owner + '/' + repo;
		const repoResponse = await fetchData(owner, repo, repoUrl);
		const repoData = await repoResponse.json();
		totalForks = repoData.forks_count;
	} catch (error) {
		if (isGitHubApiUnavailable(error)) {
			console.warn('GitHub fork metrics unavailable:', error.message);
			return { totalForks: null, newForks: null };
		}
		throw error;
	}

	const startDate = new Date();
	startDate.setDate(startDate.getDate() - 30);
	const startTime = startDate.getTime();
	let newForks = 0;
	let page = 1;
	try {
		while (true) {
			const url = 'https://api.github.com/repos/' + owner + '/' + repo + '/forks?per_page=100&sort=newest&page=' + page;
			const response = await fetchData(owner, repo, url);
			const forks: GitHubFork[] = await response.json();
			if (!Array.isArray(forks)) throw new Error('Expected the GitHub forks endpoint to return an array.');
			let reachedOlderFork = false;
			for (const fork of forks) {
				const createdAt = Date.parse(fork.created_at);
				if (!Number.isFinite(createdAt)) throw new Error('GitHub returned an invalid fork creation date.');
				if (createdAt < startTime) {
					reachedOlderFork = true;
					break;
				}
				newForks++;
			}
			if (reachedOlderFork || forks.length < 100) break;
			page++;
		}
		return { totalForks, newForks };
	} catch (error) {
		if (isGitHubApiUnavailable(error)) {
			console.warn('Recent GitHub fork metrics unavailable:', error.message);
			return { totalForks, newForks: null };
		}
		throw error;
	}
}
