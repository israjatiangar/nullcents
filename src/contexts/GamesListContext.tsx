import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type PropsWithChildren,
  type SetStateAction,
} from "react";
import { fetchDataFromAPILink, getAPIfromLocal } from "../utilities/apiHelper";

type typGameListContext = {
  freeToGamesList: Array<typFreeToGames>;
  gamerPowerList: Array<typGamerPower>;
};

const API: { FreeToGame: string; GamerPower: string } = {
  FreeToGame: "https://www.freetogame.com/api/games",
  GamerPower: "https://www.gamerpower.com/api/giveaways",
};

export const GamesListContext = createContext<typGameListContext>({
  freeToGamesList: [],
  gamerPowerList: [],
});

export default function GamesListContextProvider({
  children,
}: PropsWithChildren) {
  const [freeToGamesList, setFreeToGamesList] = useState<Array<typFreeToGames>>(
    [],
  );
  const [gamerPowerList, setGamerPowerList] = useState<Array<typGamerPower>>(
    [],
  );

  function useFetchFromAPI<Typ extends typGamerPower | typFreeToGames>(
    setterFunction: Dispatch<SetStateAction<Array<Typ>>>,
    url: string,
    storedName: string,
  ): void {
    useEffect(() => {
      const controller = new AbortController();
      const local = getAPIfromLocal(storedName);
      if (local.error) {
        fetchDataFromAPILink(url, storedName, controller.signal).then(
          (result) => {
            if (result.error) {
              console.error(result.error);
            } else {
              setterFunction(result.data);
            }
          },
        );
      } else {
        setterFunction(local.data);
      }
      return () => controller.abort();
    }, []);
  }

  useFetchFromAPI(setFreeToGamesList, API.FreeToGame, "freeToGamesData");
  useFetchFromAPI(setGamerPowerList, API.GamerPower, "gamerPowerData");

  return (
    <GamesListContext.Provider
      value={{
        freeToGamesList,
        gamerPowerList,
      }}
    >
      {children}
    </GamesListContext.Provider>
  );
}
