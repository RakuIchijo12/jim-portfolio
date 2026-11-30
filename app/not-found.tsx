import Link from "next/link";
import { Palm, Skyline } from "@/app/components/ui/scene";

export const metadata = {
  title: "404 | Jimuel Dave Rodado",
};

/** A missing route, answered the way a game answers a wrong turn. */
export default function NotFound() {
  return (
    <main className="wasted">
      <div aria-hidden="true" className="wasted__scene">
        <Skyline className="wasted__skyline" />
        <Palm className="wasted__palm wasted__palm--l" />
        <Palm className="wasted__palm wasted__palm--r" />
      </div>
      <div className="wasted__band">
        <p className="wasted__code">Error 404</p>
        <h1 className="wasted__title">Wasted</h1>
        <p className="wasted__copy t-pretty">
          This page does not exist, or it moved. Respawn at home and pick up where you left off.
        </p>
        <Link href="/" className="btn btn--primary">
          Respawn at home
        </Link>
      </div>
    </main>
  );
}
