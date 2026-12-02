import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type PropsWithChildren,
  type SetStateAction,
} from "react";
import {
  API,
  fetchDataFromAPILink,
  getAPIfromLocal,
} from "../utilities/apiHelper";

type typGameListContext = {
  freeToGamesList: Array<typFreeToGames>;
  gamerPowerList: Array<typGamerPower>;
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

  function useFetchFromAPI<T>(
    setterFunction: Dispatch<SetStateAction<Array<T>>>,
    url: string,
    storedName: string,
  ): void {
    useEffect(() => {
      const controller = new AbortController();
      async function load() {
        const local = await getAPIfromLocal<T>(storedName);
        if (controller.signal.aborted) return;
        if (local.error === null) {
          setterFunction(local.data);
          return;
        }
        const remote = await fetchDataFromAPILink<T>(
          url,
          storedName,
          controller.signal,
        );
        if (controller.signal.aborted) return;
        if (remote.error !== null) {
          console.error(remote.error);
          setterFunction([]);
          return;
        }
        setterFunction(remote.data);
      }
      load();
      return () => controller.abort();
    }, []);
  }

  useFetchFromAPI<typFreeToGames>(
    setFreeToGamesList,
    API.url.FreeToGame,
    "freeToGamesData",
  );
  useFetchFromAPI<typGamerPower>(
    setGamerPowerList,
    API.url.GamerPower,
    "gamerPowerData",
  );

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
