import { useContext, useEffect, useMemo, useState } from "react";
import {
  getCurrentDate,
  getLocaleDateString,
  sortByDate,
} from "../../utilities/DateAndTimeHelper";
import { GamesListContext } from "../../contexts/GamesListContext";
import FavouriteButton from "../FavouriteButton";
import { API } from "../../utilities/apiHelper";
import { HeroBannerError } from "./HeroBannerSkeleton";
import { FavouriteContext } from "../../contexts/FavouriteContext";
import { haptics } from "../../utilities/haptics";

export default function HeroBanner() {
  const today = new Date().toDateString();
  const now = getCurrentDate();
  const { gamerPowerList } = useContext(GamesListContext);
  const { toggleFavourite } = useContext(FavouriteContext);

  const heroBannerList = useMemo(() => {
    const now = getCurrentDate();
    return gamerPowerList
      .filter((item) => new Date(item.end_date).getTime() >= now)
      .sort((itemA, itemB) =>
        sortByDate(itemA.end_date, itemB.end_date, "Descending"),
      );
  }, [gamerPowerList, today]);
  const [count, setCount] = useState(0);
  const [timer, setTimer] = useState(0);
  const TICK = 125;
  const MAX_SLIDES = 5;
  let featured = heroBannerList[count];

  useEffect(() => {
    const timeoutID = setTimeout(() => {
      setTimer((prevTimer) => (prevTimer === TICK ? 0 : (prevTimer += 1)));
      if (timer === TICK) {
        setCount((prevCount) =>
          prevCount === MAX_SLIDES ? 0 : (prevCount += 1),
        );
      }
    }, TICK);
    return () => clearTimeout(timeoutID);
  }, [count, timer]);

  if (heroBannerList.length <= 0) {
    return <HeroBannerError />;
  }

  function dbClick() {
    haptics.select();
    toggleFavourite(API.name.GamerPower, heroBannerList[count].id);
  }

  return !featured ? null : (
    <article
      className="hero rounded-selector relative h-[75dvh] bg-size-[100%_100%] pb-4 duration-500 hover:bg-size-[105%_105%]"
      style={{
        backgroundImage: `linear-gradient(to bottom, #0002, #000e 80%), url(${featured.image} )`,
        backgroundPosition: "center, center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
      onDoubleClick={() => dbClick()}
    >
      <div className="hero-content w-full place-content-start place-items-end place-self-end">
        <div className="flex flex-col gap-2 md:w-1/2">
          <header>
            <h1 className="line-clamp-2 text-5xl font-bold text-balance md:py-2">
              {featured.title}
            </h1>
          </header>
          <div className="mb-2 flex flex-col gap-2">
            <div className="flex gap-2">
              {featured.platforms.split(",").map((item, index) => {
                return (
                  <span className="badge badge-info" key={index}>
                    {item}
                  </span>
                );
              })}
            </div>
            <span className="badge badge-sm badge-primary badge-outline">
              Offer ends:&nbsp;
              {getLocaleDateString(featured.end_date) ===
              getLocaleDateString(now.toString())
                ? `${getLocaleDateString(featured.end_date)}`
                : `Today`}
            </span>
            <p className="line-clamp-3 text-pretty">{featured.description}</p>
          </div>
          <div className="flex gap-2">
            <FavouriteButton
              apiName={API.name.GamerPower}
              GameId={featured.id}
            />
            <a
              className="btn btn-soft btn-primary"
              href={featured.open_giveaway_url}
              target="_blank"
            >
              Claim Offer
            </a>
            <a
              className="btn btn-soft btn-neutral"
              href={featured.gamerpower_url}
              target="_blank"
            >
              Learn More
            </a>
          </div>
        </div>
        <progress
          className="progress absolute right-4 bottom-2 left-4 w-auto opacity-50"
          value={timer}
          max={TICK}
        ></progress>
      </div>
    </article>
  );
}
