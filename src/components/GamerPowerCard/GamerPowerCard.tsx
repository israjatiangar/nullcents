import { useContext } from "react";
import { API } from "../../utilities/apiHelper";
import { getLocaleDateString } from "../../utilities/DateAndTimeHelper";
import { haptics } from "../../utilities/haptics";
import FavouriteButton from "../FavouriteButton";
import { FavouriteContext } from "../../contexts/FavouriteContext";

/** Return Daisy UI Cards with type typGamerPower  */
export default function GamerPowerCard({ card }: { card: typGamerPower }) {
  const { toggleFavourite } = useContext(FavouriteContext);
  function dbClick() {
    haptics.select();
    toggleFavourite(API.name.GamerPower, card.id);
  }
  return (
    <article
      className="card relative w-full max-w-md shadow-sm hover:[&_img]:scale-105"
      onDoubleClick={() => dbClick()}
    >
      <figure className="rounded-selector h-full w-full">
        <img
          className="h-full w-full object-cover duration-300"
          src={card.thumbnail}
          alt="Shoes"
          loading="lazy"
        />
      </figure>

      <div className="card-body gap-4">
        <h2 className="card-title line-clamp-1 text-xl">{card.title}</h2>
        <span className="flex gap-2">
          <span className="badge badge-dash badge-primary">Free!!</span>
          {card.worth !== "N/A" && (
            <del className="text-neutral-600">{card.worth}</del>
          )}
        </span>
        <p>
          {card.end_date !== "N/A" ? (
            <span>
              Offer ends on&nbsp;
              <strong className="text-primary">
                {getLocaleDateString(card.end_date)}
              </strong>
            </span>
          ) : (
            <span className="text-warning">End Date Unavailable </span>
          )}
          <br />
          <span className="text-xs">
            Already Claimed by
            <span className="text-primary"> {card.users}+ </span>
            people
          </span>
        </p>
      </div>
      <div className="card-actions">
        <a
          className="btn btn-soft btn-primary"
          href={card.open_giveaway_url}
          onClick={() => haptics.heavyTap()}
        >
          Claim Offer
        </a>
        <a
          className="btn btn-soft btn-neutral"
          href={card.gamerpower_url}
          onClick={() => haptics.tap()}
        >
          Learn More
        </a>
      </div>

      <FavouriteButton
        className={"absolute top-2 right-2"}
        apiName={API.name.GamerPower}
        GameId={card.id}
      />
    </article>
  );
}
