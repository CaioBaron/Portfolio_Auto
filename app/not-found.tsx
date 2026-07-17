import { Button } from "./components/button";
import { Link } from "./components/link";
import { HiArrowNarrowLeft } from "react-icons/hi";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
      <h1 className="text-9xl font-bold text-[var(--accent-primary)] font-mono">
        404
      </h1>
      <h2 className="text-2xl font-bold text-[var(--text-primary)] mt-4">
        Página não encontrada
      </h2>
      <p className="text-[var(--text-secondary)] my-6 max-w-[480px]">
        A página que você está procurando não existe ou foi movida.
      </p>
      <Link href="/">
        <Button className="w-max px-6 py-3">
          <HiArrowNarrowLeft size={20} />
          Voltar para Home
        </Button>
      </Link>
    </div>
  );
}
