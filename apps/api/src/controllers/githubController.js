const CACHE_TTL_MS = 15 * 60 * 1000;
const GITHUB_USER = 'beastspirit2005';
const REQUEST_TIMEOUT_MS = 4500;

let cache = { data: null, expiresAt: 0 };

async function fetchJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'harshit-portfolio-api',
      },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`GitHub HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function getGitHubPulse(_req, res) {
  const now = Date.now();
  if (cache.data && cache.expiresAt > now) {
    return res.status(200).json({ ...cache.data, cached: true });
  }

  try {
    const [user, repos] = await Promise.all([
      fetchJson(`https://api.github.com/users/${GITHUB_USER}`),
      fetchJson(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=10`),
    ]);

    const languageCounts = {};
    let totalStars = 0;
    for (const repo of repos) {
      if (repo.fork) continue;
      totalStars += Number(repo.stargazers_count || 0);
      if (repo.language) {
        languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
      }
    }

    const topLanguages = Object.entries(languageCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, count]) => ({ name, count }));

    const latestRepo = Array.isArray(repos)
      ? repos.find((r) => !r.fork) || repos[0]
      : null;

    const payload = {
      available: true,
      username: GITHUB_USER,
      publicRepos: Number(user.public_repos || 0),
      followers: Number(user.followers || 0),
      totalStars,
      topLanguages,
      latestRepo: latestRepo
        ? {
            name: latestRepo.name,
            url: latestRepo.html_url,
            pushedAt: latestRepo.pushed_at,
            language: latestRepo.language || null,
          }
        : null,
      fetchedAt: new Date(now).toISOString(),
    };

    cache = { data: payload, expiresAt: now + CACHE_TTL_MS };
    return res.status(200).json({ ...payload, cached: false });
  } catch {
    return res.status(200).json({
      available: false,
      username: GITHUB_USER,
      fetchedAt: new Date(now).toISOString(),
    });
  }
}

export function resetGitHubCacheForTest() {
  cache = { data: null, expiresAt: 0 };
}
