import { lazy, Suspense, useContext, useEffect, useState } from "react";
import Section from "../components/Section";
import { GamesListContext } from "../contexts/GamesListContext";
import FreeToGamesCardSkeleton, {
  FreeToGamesCardError,
} from "../components/FreeToGamesCard/FreeToGamesCardSkeleton";

const FreeToGamesCard = lazy(
  () => import("../components/FreeToGamesCard/FreeToGamesCard"),
);

export default function FreeToGamesPage() {
  const DISPLAY_NUMBER = 20;
  const [count, setCount] = useState([0, DISPLAY_NUMBER]);
  const { freeToGamesList } = useContext(GamesListContext);
  // const displayList = freeToGamesList?.slice(count[0], count[1]) ?? [];
  const [displayList, setDisplayList] = useState<Array<typFreeToGames>>([]);
  const [pagination, setPagination]: [Array<number>, Function] = useState([]);

  useEffect(() => {
    setDisplayList(freeToGamesList.slice(count[0], count[1]));
  }, [count, freeToGamesList]);

  useEffect(() => {
    const totalPages = Math.ceil(freeToGamesList?.length / DISPLAY_NUMBER);
    const newPagination: Array<number> = [];
    for (let i = 0; i < totalPages; i++) {
      newPagination.push(i);
    }
    setPagination(newPagination);
  }, [freeToGamesList]);

  const Page = {
    goto: (n: number) => {
      const totalPages = Math.ceil(freeToGamesList.length / DISPLAY_NUMBER);
      const p = Math.min(Math.max(n, 0), totalPages - 1);
      setCount([p * DISPLAY_NUMBER, p * DISPLAY_NUMBER + DISPLAY_NUMBER]);
    },
    change: (dir: -1 | 1) => {
      const total = freeToGamesList.length;

      if (dir === -1 && count[0] > 0) {
        setCount([count[0] - DISPLAY_NUMBER, count[0]]);
      } else if (dir === 1 && count[0] + DISPLAY_NUMBER < total) {
        setCount([count[0] + DISPLAY_NUMBER, count[0] + 2 * DISPLAY_NUMBER]);
      }
      return;
    },
  };
  return (
    <>
      <title>Free to Play | Nullcents</title>
      <Section className="place-items-center space-y-4">
        <header className="w-full">
          <h2 className="text-4xl font-bold">Free To Play</h2>
        </header>
        <div className="grid min-w-full grid-cols-1 gap-4 transition-all transition-discrete duration-300 lg:grid-cols-2">
          {displayList.length <= 0 && <FreeToGamesCardError />}
          {displayList.map((card, index) => (
            <Suspense fallback={<FreeToGamesCardSkeleton />} key={index}>
              <FreeToGamesCard card={card} key={index} />
            </Suspense>
          ))}
        </div>
        {displayList?.length > DISPLAY_NUMBER && (
          <div className="flex w-full justify-center gap-2">
            <button className="btn" onClick={() => Page.change(-1)}>
              «
            </button>
            <span className="carousel carousel-start join">
              {pagination.map((item, index) => (
                <button
                  className={`carousel-item join-item btn ${item === count[0] / DISPLAY_NUMBER ? "btn-primary" : ""}`}
                  key={index}
                  onClick={() => Page.goto(item)}
                >
                  {item + 1}
                </button>
              ))}
            </span>
            <button className="btn" onClick={() => Page.change(1)}>
              »
            </button>
          </div>
        )}
      </Section>
    </>
  );
}
