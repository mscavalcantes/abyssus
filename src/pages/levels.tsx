import { LevelButton } from "../components/LevelButton";

import { LogoTransparent } from "../components/svgs/LogoTransparent";
import { Link } from "react-router";

export function Levels() {
  const generateLevels = () => {
    const levels = [];

    for (let i = 0; i < 20; i++) {
      const id = i + 1;
      levels.push(<LevelButton key={i} id={id} isUnlocked={i < 14} />); // fetch `isUnlocked` value from server
    }

    return levels;
  };

  const levels = generateLevels();

  return (
    <div className="flex min-h-screen flex-col items-center gap-8 bg-black pt-16 text-white">
      <div className="w-96">
        <Link
          to="/"
          className="border border-white px-4 py-2 hover:bg-neutral-900"
        >
          voltar
        </Link>
      </div>
      <div className="w-96">
        <p className="text-2xl font-semibold">níveis</p>
      </div>
      <div className="grid h-96 w-96 grid-cols-4 gap-4 border border-white p-4">
        {levels}
      </div>
    </div>
  );
}
