import { useState } from 'react';
import { FiArrowUpRight, FiGithub, FiStar } from 'react-icons/fi';

function RepoArchive({ repos, filters }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleRepos =
    activeFilter === 'All'
      ? repos
      : repos.filter((repo) => repo.category === activeFilter);

  return (
    <div className="repo-archive">
      <div className="filter-bar" role="tablist" aria-label="Filter repositories">
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-pill ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="repo-grid">
        {visibleRepos.map((repo) => (
          <article className="repo-card" key={repo.name}>
            <div className="repo-card__top">
              <span className="repo-card__lang">
                <i className={`lang-dot lang-dot--${repo.language.toLowerCase().replace(/[^a-z0-9]/g, '')}`} />
                {repo.language}
              </span>
              <span className="repo-card__year">
                {repo.stars ? (
                  <span className="repo-card__star">
                    <FiStar />
                    {repo.stars}
                  </span>
                ) : null}
                {repo.year}
              </span>
            </div>

            <h3>{repo.name}</h3>
            <p>{repo.summary}</p>

            <div className="tag-row">
              {repo.tags.map((tag) => (
                <span className="mono-tag mono-tag--subtle" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <div className="repo-card__footer">
              <a
                className="repo-link"
                href={repo.url}
                target="_blank"
                rel="noreferrer"
              >
                <FiGithub />
                <span>Source</span>
                <FiArrowUpRight />
              </a>
              {repo.liveUrl && (
                <a
                  className="repo-link repo-link--accent"
                  href={repo.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Live</span>
                  <FiArrowUpRight />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default RepoArchive;
