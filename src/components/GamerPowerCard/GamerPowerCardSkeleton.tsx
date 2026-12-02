import { WarningIcon } from "@phosphor-icons/react/dist/ssr";
import ReloadButton from "../ReloadButton";

export default function GamerPowerCardSkeleton() {
  return (
    <article className="card bg-base-100 min-w-96 shadow-sm">
      <figure className="relative">
        <div className="bg-base-200 skeleton h-48 w-full"></div>
      </figure>
      <div className="card-body">
        <div className="mb-2 flex items-center gap-2">
          <div className="badge skeleton h-4 w-20"></div>
          <div className="badge skeleton h-4 w-12"></div>
        </div>
        <div className="bg-base-200 skeleton mb-3 h-4 w-3/4"></div>
        <h2 className="bg-base-200 skeleton mb-3 h-6 w-full"></h2>
        <div className="space-y-2">
          <div className="bg-base-200 skeleton h-4 w-full"></div>
          <div className="bg-base-200 skeleton h-4 w-5/6"></div>
        </div>
        <div className="bg-base-200 skeleton mt-3 h-4 w-2/5"></div>
        <div className="card-actions mt-6">
          <div className="btn btn-accent skeleton w-28"></div>
          <div className="btn btn-soft btn-primary skeleton w-36"></div>
        </div>
      </div>
    </article>
  );
}

export function GamerPowerCardError(): React.JSX.Element {
  return (
    <article
      className="card bg-base-100 col-span-full min-h-72 w-full shadow-sm"
      role="status"
    >
      <div className="card-body items-center justify-center text-center">
        <WarningIcon weight="duotone" size="4rem" />
        <h2 className="card-title">Wow, it's so empty</h2>
        <p className="text-base-content/60 text-pretty">
          No giveaways right now. Try again in a bit.
        </p>
        <ReloadButton />
      </div>
    </article>
  );
}
