import { LogoTransparent } from "../components/svgs/LogoTransparent";
import { Link } from "react-router";

export function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-black pt-8 pb-44 text-white">
      <div className="flex flex-col items-center gap-2">
        <LogoTransparent />
        <h1 className="text-4xl font-semibold">ABYSSUS</h1>
      </div>
      <div className="flex flex-col items-center gap-4">
        <p className="text-2xl">20 enigmas, 20 desafios.</p>
        <p className="text-2xl text-red-600">você é capaz?</p>
      </div>
      <div className="flex w-96 flex-col gap-8 border border-white p-8">
        <h2 className="text-center text-2xl font-semibold">
          informações úteis
        </h2>
        <ol className="flex list-inside list-decimal flex-col gap-4">
          <li>
            as respostas de cada enigma são palavras contendo somente letras
            e/ou números.
          </li>
          <li>as respostas não contêm espaços ou símbolos.</li>
          <li>
            as respostas não têm distinção entre letras maiúsculas ou
            minúsculas. isso quer dizer, por exemplo, que "S4V3M3", "s4v3m3", e
            "S4v3m3" são todas respostas válidas para o mesmo enigma.
          </li>
        </ol>
        <p className="text-center text-2xl text-red-600">boa sorte</p>
      </div>
      <Link
        to="/levels"
        className="border px-8 py-4 text-2xl font-semibold hover:bg-neutral-900"
      >
        começar
      </Link>
    </div>
  );
}
