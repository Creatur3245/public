import { fetchData } from './fetch-data';
import { getForkCount } from './get-forks';

jest.mock('./fetch-data', () => ({
	fetchData: jest.fn(),
	isGitHubApiUnavailable: jest.fn(() => false),
}));

const mockedFetchData = fetchData as jest.MockedFunction<typeof fetchData>;

describe('GitHub fork metrics', () => {
	beforeEach(() => {
		jest.useFakeTimers().setSystemTime(new Date('2026-12-28T12:00:00.000Z'));
		jest.clearAllMocks();
	});
	afterEach(() => jest.useRealTimers());

	test('stops paging after the first fork older than the 30-day window', async () => {
		mockedFetchData
			.mockResolvedValueOnce({ json: async () => ({ forks_count: 12 }) } as Response)
			.mockResolvedValueOnce({
				json: async () => [
					{ id: 1, created_at: '2026-12-20T00:00:00.000Z' },
					{ id: 2, created_at: '2026-11-30T00:00:00.000Z' },
					{ id: 3, created_at: '2026-11-20T00:00:00.000Z' },
				],
			} as Response);

		await expect(getForkCount()).resolves.toEqual({ totalForks: 12, newForks: 2 });
		expect(mockedFetchData).toHaveBeenCalledTimes(2);
		expect(mockedFetchData.mock.calls[1][2]).toContain('sort=newest');
	});
});
