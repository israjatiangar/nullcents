import { WarningIcon } from "@phosphor-icons/react/dist/ssr";
import ReloadButton from "../ReloadButton";

export default function FreeToGamesCardSkeleton() {
  return (
    <div
      className="card sm:card-side bg-base-200 overflow-clip outline-1 outline-transparent"
      aria-busy="true"
      aria-label="Loading game"
    >
      <figure className="aspect-365/206 h-fit max-w-full overflow-clip sm:aspect-square md:w-1/2">
        <div className="skeleton h-full w-full rounded-none" />
      </figure>

      <div className="card-body">
        <div className="skeleton h-7 w-3/4" />

        <div className="flex gap-2">
          <div className="skeleton h-5 w-16 rounded-full" />
          <div className="skeleton h-5 w-20 rounded-full" />
        </div>

        <div className="space-y-2">
          <div className="skeleton h-3 w-2/3" />
          <div className="skeleton h-3 w-1/2" />
        </div>

        <div className="space-y-2">
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-5/6" />
          <div className="skeleton h-4 w-2/3" />
        </div>

        <div className="card-actions sm:justify-end">
          <div className="skeleton rounded-field h-10 w-24" />
          <div className="skeleton rounded-field h-10 w-28" />
        </div>
      </div>
    </div>
  );
}

export function FreeToGamesCardError() {
  return (
    <article
      className="card bg-base-200 col-span-full place-content-center place-items-center"
      role="status"
    >
      <div className="card-body place-content-center place-items-center text-center">
        <WarningIcon weight="duotone" size="4rem" />
        <h2 className="card-title">Wow, it's so empty</h2>
        <p className="text-base-content/60 text-pretty">
          Nothing here yet. Try again in a bit.
        </p>
        <ReloadButton />
      </div>
    </article>
  );
}
