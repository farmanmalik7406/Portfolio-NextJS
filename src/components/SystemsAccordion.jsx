import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';

function SystemsAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="systems-list" data-reveal>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `system-panel-${item.index}`;
        const triggerId = `system-trigger-${item.index}`;

        return (
          <div className={`system-row ${isOpen ? 'is-open' : ''}`} key={item.index}>
            <button
              id={triggerId}
              type="button"
              className="system-row__trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => handleToggle(idx)}
            >
              <span className="system-row__index">{item.index}</span>
              <span className="system-row__title">{item.title}</span>
              <span className="system-row__scope">{item.scope}</span>
              <span className="system-row__icon" aria-hidden="true">
                <FiPlus />
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className="system-row__panel"
            >
              <div className="system-row__inner">
                <div className="system-row__grid">
                  <div className="system-row__overview">
                    <p>{item.summary}</p>
                    <div className="tag-row">
                      {item.stack.map((tech) => (
                        <span className="mono-tag" key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ul className="impact-list">
                    {item.impact.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default SystemsAccordion;
