import { ArrowsClockwiseIcon } from "@phosphor-icons/react/dist/ssr";

export default function ReloadButton() {
  return (
    <button
      className="btn btn-primary col-span-full w-fit place-self-center"
      onClick={() => location.reload()}
    >
      <ArrowsClockwiseIcon weight="duotone" size="1.5rem" />
      Refresh the Page
    </button>
  );
}
