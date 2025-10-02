export function Logo({ className }: { className?: string }) {
  return (
    <svg
      width="192"
      height="192"
      viewBox="0 0 192 192"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="192" height="192" fill="black" />
      <path
        d="M100 150.622L128.072 102L135 106L103.609 160.368L159.55 128.072L163.55 135L109.856 166H174V174H18V166H81.6934L28 135L32 128.072L88.6143 160.759L57 106L63.9277 102L92 150.622V18H100V150.622Z"
        fill="white"
      />
    </svg>
  );
}
