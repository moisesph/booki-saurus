import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";

// Facebook is only enabled when both keys exist (avoids the startup warning).
const facebookConfigured = Boolean(
  process.env.FACEBOOK_CLIENT_ID && process.env.FACEBOOK_CLIENT_SECRET,
);

export const auth = betterAuth({
  // No `database` on purpose (stateless mode): the session and the temporary
  // OAuth state live in encrypted cookies, protected by BETTER_AUTH_SECRET.
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 60 * 24 * 7, // 7 days
      strategy: "jwe",
    },
  },
  account: {
    storeStateStrategy: "cookie",
    storeAccountCookie: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
    ...(facebookConfigured && {
      facebook: {
        clientId: process.env.FACEBOOK_CLIENT_ID as string,
        clientSecret: process.env.FACEBOOK_CLIENT_SECRET as string,
      },
    }),
  },
  plugins: [nextCookies()], // always last
});