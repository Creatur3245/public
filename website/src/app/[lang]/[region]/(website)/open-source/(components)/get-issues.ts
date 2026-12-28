import { fetchData, isGitHubApiUnavailable } from './fetch-data';

const owner = 'socialincome-san';
const repo = 'public';

interface Issue {
	id: number;
	url: string;
	title: string;
	labels: string[];
}

interface IssuesResponse {
	issues: Issue[];
	labels: string[];
}

export async function getIssuesData(): Promise<IssuesResponse | null> {
	try {
		const issues: Issue[] = [];
		const labels: string[] = [];
		let page = 1;
		let hasMore = true;
		while (hasMore) {
			const url = 'https://api.github.com/repos/' + owner + '/' + repo + '/issues?state=open&per_page=100&page=' + page;
			const response = await fetchData(owner, repo, url);
			const data = await response.json();
			if (!Array.isArray(data)) throw new Error('Expected the GitHub issues endpoint to return an array.');
			if (data.length === 0) break;
			const filteredIssues = data
				.filter((issue: any) => !issue.pull_request)
				.map((issue: any) => {
					const issueLabels = issue.labels.map((label: any) => label.name);
					issueLabels.forEach((label: string) => {
						if (!labels.includes(label)) labels.push(label);
					});
					return { id: issue.id, url: issue.html_url, title: issue.title, labels: issueLabels };
				});
			issues.push(...filteredIssues);
			hasMore = data.length === 100;
			page++;
		}
		return { issues, labels };
	} catch (error) {
		if (isGitHubApiUnavailable(error)) {
			console.warn('GitHub issue metrics unavailable:', error.message);
			return null;
		}
		throw error;
	}
}
