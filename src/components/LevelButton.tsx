import { Link } from "react-router";

export function LevelButton({
  id,
  isUnlocked,
}: {
  id: number;
  isUnlocked: boolean;
}) {
  const link = isUnlocked ? `/level/${id}` : "#";

  const className = isUnlocked
    ? "grid place-items-center border border-white text-lg hover:bg-neutral-900"
    : "grid place-items-center border text-neutral-800 border-neutral-800 text-lg";

  return (
    <Link to={link} className={className}>
      {id}
    </Link>
  );
}
