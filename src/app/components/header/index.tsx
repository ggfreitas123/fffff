import App from "next/app";
import { pages } from "next/dist/build/templates/app-page";
import Link from "next/link";


export function Header() {
  return (
    <header className="flex px-2 py-4 bg-zinc-900 text-white">
      <div className="flex items-center justify-between w-full mx-auto max-w-7xl">
        <div className="text-white">
          Minhas Férias
        </div>
        <nav>
          <ul className="flex text-white items-center justify-center gap-10">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/contatow">Contatos</Link></li>
            <li><Link href="/sobre">Sobre</Link></li>

            
          </ul>
        </nav>
      </div>
    </header>
  );
}
