import { FiArrowUpRight } from 'react-icons/fi';

function ServicesSection({ items }) {
  return (
    <div className="services-grid">
      {items.map((service) => {
        const Icon = service.icon;
        return (
          <article className="service-card" data-reveal-card key={service.index}>
            <div className="service-card__top">
              <span className="service-card__index">{service.index}</span>
              <span className="service-card__icon" aria-hidden="true">
                <Icon />
              </span>
            </div>

            <div className="service-card__head">
              <h3>{service.title}</h3>
              <p className="service-card__tagline">{service.tagline}</p>
            </div>

            <p className="service-card__summary">{service.summary}</p>

            <ul className="impact-list service-card__list">
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="service-card__footer">
              <span className="mono-label">{service.engagement}</span>
              <a className="repo-link repo-link--accent" href="#contact">
                <span>Discuss project</span>
                <FiArrowUpRight />
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default ServicesSection;
