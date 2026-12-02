import { minutesToMilliseconds } from "./DateAndTimeHelper";
import { tryCatch } from "./tryCatch";

export const API: {
  url: { FreeToGame: string; GamerPower: string };
  name: { FreeToGame: typApiName; GamerPower: typApiName };
} = {
  url: {
    FreeToGame: "https://www.freetogame.com/api/games",
    GamerPower: "https://www.gamerpower.com/api/giveaways",
  },
  name: {
    FreeToGame: "FTG",
    GamerPower: "GP",
  },
};

export async function getAPIfromLocal<T>(
  storedName: string,
): Promise<typResult<Array<T>>> {
  const [stored, error] = await tryCatch(() =>
    localStorage.getItem(storedName),
  );
  if (error !== null) return { data: null, error };
  if (stored === null)
    return { data: null, error: new Error("Empty Cached Data") };

  const [storedData, parseError] = await tryCatch<typLocalData<T>>(() =>
    JSON.parse(stored),
  );

  if (parseError !== null) return { data: null, error: parseError };

  const expiry = storedData?.expiresAt
    ? new Date(storedData.expiresAt).getTime()
    : new Date().getTime();

  if (expiry - Date.now() <= 0) {
    const error = new Error("Expired Data");
    return { data: null, error };
  }
  if (storedData?.data.length <= 0) {
    const error = new Error("Empty Data");
    return { data: null, error };
  }

  const data = storedData?.data ?? [];
  return { data, error: null };
}

export async function fetchDataFromAPILink<T>(
  fetchLink: string,
  storeAsName: string,
  signal?: AbortSignal,
): Promise<typResult<Array<T>>> {
  const [response, error] = await tryCatch(() => fetch(fetchLink, { signal }));
  if (error) {
    return { data: null, error };
  }

  if (!response.ok) {
    const error = Error(response.status.toString());
    return { data: null, error };
  }

  const [fetchedData, parseError] = await tryCatch(() => response.json());
  if (parseError !== null) return { data: null, error: parseError };

  const expiry = new Date(Date.now() + minutesToMilliseconds(10));

  const localData: typLocalData<T> = {
    expiresAt: expiry,
    data: fetchedData,
  };
  localStorage.setItem(storeAsName, JSON.stringify(localData));
  return { data: fetchedData, error: null };
}
