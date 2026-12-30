import { useEffect, useState } from 'react';

const username = 'Sanjanabanjare';
const featured = ['Harloge', 'gympro', 'eduverse-3d', 'Real-Time-Process-Monitoring-Dashboard'];

export default function GitHubActivity() {
  const [repos, setRepos] = useState([]);
  const [activity, setActivity] = useState([]);
  const [status, setStatus] = useState('loading');
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6500);
    const request = url => fetch(url, { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then(response => { if (!response.ok) throw new Error('GitHub is unavailable'); return response.json(); });
    Promise.all([
      request(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`),
      request(`https://api.github.com/users/${username}/events/public?per_page=100`).catch(() => []),
    ])
      .then(([data, events]) => {
        const byName = new Map(data.map(repo => [repo.name.toLowerCase(), repo]));
        setRepos(featured.map(name => byName.get(name.toLowerCase())).filter(Boolean));
        setActivity(events.filter(event => event.type === 'PushEvent').slice(0, 4));
        setStatus('ready');
      })
      .catch(() => setStatus('offline'))
      .finally(() => clearTimeout(timer));
    return () => { controller.abort(); clearTimeout(timer); };
  }, []);

  return <section className="github-activity" aria-labelledby="github-title">
    <div className="github-activity-heading"><div><p className="section-kicker">OPEN SOURCE</p><h3 id="github-title">Recent <span>repository activity.</span></h3></div><a href={`https://github.com/${username}?tab=repositories`} target="_blank" rel="noopener noreferrer">GitHub profile ↗</a></div>
    {status === 'loading' && <p className="github-status" role="status">Checking public repository details…</p>}
    {status === 'offline' && <p className="github-status">Repository details are temporarily unavailable. <a href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer">Open GitHub profile ↗</a></p>}
    {status === 'ready' && (repos.length ? <div className="github-repo-grid">{repos.map(repo => <a key={repo.id} className="github-repo-card" href={repo.html_url} target="_blank" rel="noopener noreferrer"><span className="repo-language">{repo.language || 'Repository'}</span><strong>{repo.name}</strong><span>{repo.description || 'Explore the source on GitHub.'}</span><small>Updated {new Date(repo.pushed_at || repo.updated_at).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })} <b>★ {repo.stargazers_count}</b></small></a>)}</div> : <p className="github-status">No featured public repositories were returned. <a href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer">Browse GitHub ↗</a></p>)}
    {status === 'ready' && <div className="github-push-activity"><h4>Recent public pushes</h4>{activity.length ? <ul>{activity.map(event => <li key={event.id}><a href={`https://github.com/${event.repo.name}`} target="_blank" rel="noopener noreferrer">{event.repo.name}</a><span>{event.payload.commits?.length || 1} commit{(event.payload.commits?.length || 1) === 1 ? '' : 's'}</span><time dateTime={event.created_at}>{new Date(event.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</time></li>)}</ul> : <p className="github-status">No recent public push events were returned. <a href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer">See GitHub activity ↗</a></p>}</div>}
    <p className="github-footnote">Public repository metadata and push events from GitHub’s REST API. Private contribution history is not requested, and no access token is shipped to the browser.</p>
  </section>;
}
