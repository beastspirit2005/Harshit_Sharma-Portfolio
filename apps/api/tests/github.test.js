import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import app from '../src/app.js';
import { resetGitHubCacheForTest } from '../src/controllers/githubController.js';

test('GET /api/github returns structured payload gracefully', async () => {
  resetGitHubCacheForTest();
  const originalFetch = global.fetch;

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  try {
    const { port } = server.address();
    global.fetch = async (url) => {
      if (String(url).startsWith('http://127.0.0.1')) return originalFetch(url);
      if (String(url).endsWith('/users/beastspirit2005')) {
        return new Response(JSON.stringify({ public_repos: 12, followers: 8 }), { status: 200 });
      }
      return new Response(
        JSON.stringify([
          {
            name: 'Digital-Rakshak',
            html_url: 'https://github.com/beastspirit2005/Digital-Rakshak',
            pushed_at: '2026-12-20T10:00:00Z',
            language: 'Python',
            stargazers_count: 3,
            fork: false,
          },
          {
            name: 'GoalForge_Ai-',
            html_url: 'https://github.com/beastspirit2005/GoalForge_Ai-',
            pushed_at: '2026-12-18T10:00:00Z',
            language: 'TypeScript',
            stargazers_count: 1,
            fork: false,
          },
        ]),
        { status: 200 }
      );
    };

    const res = await fetch(`http://127.0.0.1:${port}/api/github`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.available, true);
    assert.equal(body.publicRepos, 12);
    assert.equal(body.totalStars, 4);
    assert.equal(body.latestRepo.name, 'Digital-Rakshak');
    assert.equal(body.topLanguages.length, 2);
  } finally {
    global.fetch = originalFetch;
    await new Promise((resolve) => server.close(resolve));
  }
});

test('GET /api/github degrades gracefully when upstream fails', async () => {
  resetGitHubCacheForTest();
  const originalFetch = global.fetch;

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  try {
    const { port } = server.address();
    global.fetch = async (url) => {
      if (String(url).startsWith('http://127.0.0.1')) return originalFetch(url);
      throw new Error('network down');
    };

    const res = await fetch(`http://127.0.0.1:${port}/api/github`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.available, false);
    assert.equal(body.username, 'beastspirit2005');
  } finally {
    global.fetch = originalFetch;
    await new Promise((resolve) => server.close(resolve));
  }
});
