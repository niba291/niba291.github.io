export interface GitHubContribution {
    date: string;
    count: number;
    level: number;
}

export interface ContributionsResponse {
    total: number;
    days: number;
    contributions: GitHubContribution[];
}

export async function getContributions(
    username: string,
    opts: { signal?: AbortSignal } = {}
): Promise<ContributionsResponse> {
    const url = `https://github.com/users/${username}/contributions`;

    try {
        const res = await fetch(url, { signal: opts.signal });
        if (!res.ok) {
            console.warn(`[github] ${res.status} ${res.statusText} for ${username}`);
            return emptyResponse();
        }

        const contributions = parseContributions(await res.text());

        return {
            total: contributions.reduce((sum, c) => sum + c.count, 0),
            days: contributions.length,
            contributions,
        };
    } catch (error) {
        if (error instanceof Error && error.name === "AbortError") throw error;
        console.warn(`[github] failed to fetch contributions for ${username}:`, error);
        return emptyResponse();
    }
}

function parseContributions(html: string): GitHubContribution[] {
    const counts = new Map<string, number>();
    for (const match of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
        const count = match[2].match(/([\d,]+)\s+contributions?/);
        counts.set(match[1], count ? Number(count[1].replace(/,/g, "")) : 0);
    }

    const contributions: GitHubContribution[] = [];
    for (const match of html.matchAll(/<td\b[^>]*>/g)) {
        const tag = match[0];
        const date = tag.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
        if (!date) continue;
        const id = tag.match(/\bid="([^"]+)"/)?.[1];
        const level = Number(tag.match(/\bdata-level="(\d)"/)?.[1]);
        contributions.push({
            date,
            count: (id && counts.get(id)) || 0,
            level: Number.isFinite(level) ? Math.min(Math.max(level, 0), 4) : 0,
        });
    }

    return contributions.sort((a, b) => a.date.localeCompare(b.date));
}

function emptyResponse(): ContributionsResponse {
    return {
        total: 0,
        days: 0,
        contributions: [],
    };
}
