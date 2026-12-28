import { getStarCount } from './get-stars';

jest.mock('./fetch-data', () => ({
	fetchData: jest.fn(),
	isGitHubApiUnavailable: jest.fn(() => false),
}));

const mockedFetchData = jest.requireMock('./fetch-data').fetchData;

describe('GitHub star metrics', () => {
	beforeEach(() => jest.clearAllMocks());

	test('uses public repository metadata and avoids the restricted stargazers listing endpoint', async () => {
		mockedFetchData.mockResolvedValue(new Response(JSON.stringify({ stargazers_count: 321 }), { status: 200 }));

		await expect(getStarCount()).resolves.toEqual({ totalStars: 321, newStars: null });
		expect(mockedFetchData).toHaveBeenCalledTimes(1);
		expect(mockedFetchData.mock.calls[0][2]).not.toContain('/stargazers');
	});
});
