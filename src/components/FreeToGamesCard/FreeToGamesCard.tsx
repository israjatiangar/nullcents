import { useContext } from "react";
import { API } from "../../utilities/apiHelper";
import { haptics } from "../../utilities/haptics";
import FavouriteButton from "../FavouriteButton";
import { FavouriteContext } from "../../contexts/FavouriteContext";

export default function FreeToGamesCard({ card }: { card: typFreeToGames }) {
  const { toggleFavourite } = useContext(FavouriteContext);
  function dbClick() {
    haptics.select();
    toggleFavourite(API.name.FreeToGame, card.id);
  }
  return (
    card && (
      <article
        className="card sm:card-side bg-base-200 hover:outline-primary max-h-auto relative overflow-clip outline-1 duration-200 hover:outline-2 hover:[&_img]:scale-105"
        onDoubleClick={() => dbClick()}
      >
        <figure className="flex-1 overflow-clip">
          <img
            className="h-full w-full object-cover duration-300 md:aspect-square"
            src={card.thumbnail}
            alt="Movie"
            loading="lazy"
          />
        </figure>
        <div className="card-body flex-1">
          <h2 className="card-title line-clamp-1">{card.title}</h2>
          <p className="space-y-2 space-x-2 text-pretty">
            {card.platform.split(",").map((item, index) => (
              <span
                className="badge badge-sm badge-primary badge-soft text-xs"
                key={index}
              >
                {item}
              </span>
            ))}
            <br />
            {card.publisher === card.developer ? (
              <span className="text-xs">
                Developed And Published by{" "}
                <strong className="text-primary">{card.publisher}</strong>
              </span>
            ) : (
              <>
                <span className="text-xs">
                  Published by{" "}
                  <strong className="text-primary">{card.publisher}</strong>
                </span>
                <br />
                <span className="text-xs">
                  Developed by{" "}
                  <strong className="text-primary">{card.developer}</strong>
                </span>
              </>
            )}
            <span className="line-clamp-4 text-pretty">
              {card.short_description}
            </span>
          </p>
          <div className="card-actions sm:justify-end">
            <a
              className="btn btn-primary"
              href={card.game_url}
              onClick={() => haptics.heavyTap()}
              target="_blank"
            >
              See Game
            </a>
            <a
              className="btn btn-soft"
              href={card.freetogame_profile_url}
              onClick={() => haptics.tap()}
              target="_blank"
            >
              View More
            </a>
          </div>
        </div>
        <FavouriteButton
          className="absolute top-2 left-2"
          apiName={API.name.FreeToGame}
          GameId={card.id}
        />
      </article>
    )
  );
}
