function BrandMark() {
  return (
    <span className="site-brand__mark" aria-hidden="true">
      <svg
        className="brand-mark-svg"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          className="brand-mark-svg__frame"
          x="2.5"
          y="2.5"
          width="39"
          height="39"
          rx="10"
          pathLength="1"
          stroke="rgba(244, 241, 234, 0.28)"
          strokeWidth="1.5"
        />
        <path
          className="brand-mark-svg__glyph brand-mark-svg__glyph--1"
          d="M11.5 31V13H20.5M11.5 21.5H18.5"
          pathLength="1"
          stroke="#f4f1ea"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="brand-mark-svg__glyph brand-mark-svg__glyph--2"
          d="M23.5 31V13L29 22.5L34.5 13V31"
          pathLength="1"
          stroke="#ff5b2e"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default BrandMark;
