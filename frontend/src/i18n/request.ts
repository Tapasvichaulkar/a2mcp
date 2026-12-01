
import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async () => {
  const store = await cookies();

  const locale =
    store.get("locale")?.value === "fr" ? "fr" : "en";

  const messages =
    locale === "fr"
      ? (await import("../message/fr.json")).default
      : (await import("../message/en.json")).default;

  return {
    locale,
    messages,
  };
});
