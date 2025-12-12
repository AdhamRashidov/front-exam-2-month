export const Logo = () => {
  return (
    <svg viewBox="0 0 180 50" xmlns="http://www.w3.org/2000/svg">
      <g
        id="book-icon"
        stroke="#1f2937"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 13 16 C 12 22 12 32 13 36 C 15.5 37.2 18.5 36.8 21 37 L 21 15 C 18.5 15.2 15.5 14.8 13 16 Z" />
        <path d="M 29 16 C 30 22 30 32 29 36 C 26.5 37.2 23.5 36.8 21 37 L 21 15 C 23.5 15.2 26.5 14.8 29 16 Z" />
        <line x1="21" y1="15" x2="21" y2="37" />
      </g>

      <text
        x="38"
        y="31"
        fontFamily="system-ui, -apple-system, sans-serif"
        fill="#1f2937"
      >
        <tspan fontSize="16" fontWeight="700" letterSpacing="-0.5">
          Learning
        </tspan>
        <tspan fontSize="13" fontWeight="400" letterSpacing="1" fill="#4b5563">
          {" "}
          CENTER
        </tspan>
      </text>
    </svg>
  );
};
