import { supabase } from "@/lib/supabase";
import { makeRedirectUri } from "expo-auth-session";
// import * as QueryParams from "expo-auth-session/build/QueryParams";
import * as WebBrowser from "expo-web-browser";

WebBrowser.maybeCompleteAuthSession();
const redirectTo = makeRedirectUri();

function getParams(url: string) {
  // Supabase's default (implicit) flow returns tokens in the URL fragment: ...#access_token=...&refresh_token=...
  const raw = url.split("#")[1] ?? url.split("?")[1] ?? "";
  return Object.fromEntries(new URLSearchParams(raw)) as Record<string, string>;
}

const createSessionFromUrl = async (url: string) => {
  //   const { params, errorCode } = QueryParams.getQueryParams(url);
  const params = getParams(url);
  if (params.error) throw new Error(params.error_description ?? params.error);

  //   if (errorCode) throw new Error(errorCode);
  const { access_token, refresh_token } = params;
  if (!access_token) return;

  const { data, error } = await supabase.auth.setSession({
    access_token,
    refresh_token,
  });
  if (error) throw error;
  return data.session;
};

export const performOAuth = async (provider: "google" | "github") => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: provider,
    options: {
      redirectTo,
      skipBrowserRedirect: true,
    },
  });
  if (error) throw error;

  const res = await WebBrowser.openAuthSessionAsync(
    data?.url ?? "",
    redirectTo,
  );

  if (res.type === "success") {
    const { url } = res;
    await createSessionFromUrl(url);
  }
};
