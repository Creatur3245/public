import { fetchData, isGitHubApiUnavailable } from './fetch-data';

const owner = 'socialincome-san';
const repo = 'public';

interface GitHubCommit {
	author: {
		id: number;
		login: string;
		avatar_url: string;
	} | null;
	commit: {
		author: {
			date: string;
		};
	};
}

export async function getCommits(): Promise<{ totalCommits: number | null; newCommits: number | null }> {
	try {
		const endDate = new Date().toISOString();
		const startDate = new Date();
		startDate.setDate(startDate.getDate() - 30);
		const startDateISO = startDate.toISOString();
		const commitUrl =
			'https://api.github.com/repos/' + owner + '/' + repo + '/commits?since=' + startDateISO + '&until=' + endDate;
		const recentCommitsRes = await fetchData(owner, repo, commitUrl);
		const recentCommits: GitHubCommit[] = await recentCommitsRes.json();
		const totalCommitsUrl = 'https://api.github.com/repos/' + owner + '/' + repo + '/commits?per_page=1';
		const totalCommitsRes = await fetchData(owner, repo, totalCommitsUrl);
		const linkHeader = totalCommitsRes.headers.get('link');
		let totalCommits = 1;
		if (linkHeader) {
			const match = linkHeader.match(/&page=(\d+)>; rel="last"/);
			if (match) totalCommits = parseInt(match[1], 10);
			else console.warn('GitHub commit pagination header could not be parsed.');
		} else {
			console.warn('GitHub commit pagination header is missing; assuming one commit.');
		}
		return { totalCommits, newCommits: Array.isArray(recentCommits) ? recentCommits.length : 0 };
	} catch (error) {
		if (isGitHubApiUnavailable(error)) {
			console.warn('GitHub commit metrics unavailable:', error.message);
			return { totalCommits: null, newCommits: null };
		}
		throw error;
	}
}
