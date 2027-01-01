import { useState } from 'react';
import { FiArrowUpRight, FiGithub, FiPause, FiPlay, FiTerminal } from 'react-icons/fi';
import AsciiField from './AsciiField';
import { useReducedMotion } from '../hooks/useReducedMotion';

function FlagshipShowcase({ project }) {
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <article className="flagship-card" data-reveal-card>
      <div className="flagship-card__visual">
        <AsciiField
          cols={58}
          rows={22}
          fps={12}
          seedOffset={0.9}
          paused={paused}
          className="ascii-field--flagship"
        />

        {!reducedMotion && (
          <button
            type="button"
            className="ascii-toggle"
            onClick={() => setPaused((prev) => !prev)}
            aria-label={paused ? 'Resume background animation' : 'Pause background animation'}
            aria-pressed={paused}
          >
            {paused ? <FiPlay /> : <FiPause />}
            <span>{paused ? 'Play' : 'Pause'}</span>
          </button>
        )}

        <div className="flagship-terminal" aria-hidden="true">
          <div className="flagship-terminal__bar">
            <span className="flagship-terminal__dots">
              <i />
              <i />
              <i />
            </span>
            <span className="flagship-terminal__title">
              <FiTerminal />
              farmanmalik7406 / AnimationStudio
            </span>
          </div>

          <div className="flagship-terminal__body">
            {project.commands.map((cmd, idx) => (
              <div className="flagship-terminal__line" key={cmd}>
                <span className="flagship-terminal__prompt">0{idx + 1} $</span>
                <code>{cmd}</code>
              </div>
            ))}
          </div>

          <div className="flagship-terminal__metrics">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flagship-card__content">
        <div className="card-meta-row">
          <span className="status-badge status-badge--accent">{project.badge}</span>
          <span className="mono-label">{project.eyebrow}</span>
        </div>

        <h3>{project.title}</h3>
        <p className="flagship-card__summary">{project.summary}</p>

        <div className="tag-row">
          {project.stack.map((item) => (
            <span className="mono-tag" key={item}>
              {item}
            </span>
          ))}
        </div>

        <div className="card-actions">
          <a
            className="btn btn--primary"
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
          >
            <FiGithub />
            <span>Explore repository</span>
            <FiArrowUpRight />
          </a>
        </div>
      </div>
    </article>
  );
}

export default FlagshipShowcase;
