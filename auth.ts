import NextAuth from "next-auth";

function decodeJwtPayload(token: string): Record<string, unknown> {
  const payload = token.split(".")[1];
  const decoded = Buffer.from(payload, "base64url").toString("utf-8");
  return JSON.parse(decoded);
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  debug: true,
  providers: [
    {
      id: "event-engine",
      name: "Event Engine",
      type: "oauth",
      authorization: {
        url: `${process.env.AUTH_EVENT_ENGINE_ISSUER}/api/oauth/authorize`,
        params: { scope: "openid read" },
      },
      token: `${process.env.AUTH_EVENT_ENGINE_ISSUER}/api/oauth/token`,
      clientId: process.env.AUTH_EVENT_ENGINE_ID,
      clientSecret: process.env.AUTH_EVENT_ENGINE_SECRET,
      checks: ["pkce", "state"],
      userinfo: {
        request: async ({ tokens }: { tokens: { access_token?: string } }) => {
          const payload = decodeJwtPayload(tokens.access_token as string);
          return {
            sub: payload.sub as string,
            email: payload.email as string,
            name: (payload.name as string) ?? undefined,
          };
        },
      },
      profile(profile) {
        return {
          id: profile.sub,
          email: profile.email,
          name: profile.name ?? profile.email,
        };
      },
    },
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth }) {
      return !!auth?.user;
    },
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token;
        token.refreshToken = account.refresh_token;
        token.expiresAt = account.expires_at;
        return token;
      }

      if (token.expiresAt && Date.now() < token.expiresAt * 1000) {
        return token;
      }

      if (!token.refreshToken) {
        token.error = "RefreshTokenError";
        return token;
      }

      try {
        const response = await fetch(
          `${process.env.AUTH_EVENT_ENGINE_ISSUER}/api/oauth/token`,
          {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
              grant_type: "refresh_token",
              refresh_token: token.refreshToken,
              client_id: process.env.AUTH_EVENT_ENGINE_ID!,
              client_secret: process.env.AUTH_EVENT_ENGINE_SECRET!,
            }),
          },
        );

        const refreshed = await response.json();

        if (!response.ok) {
          throw new Error("Refresh failed");
        }

        token.accessToken = refreshed.access_token;
        token.refreshToken = refreshed.refresh_token ?? token.refreshToken;
        token.expiresAt =
          refreshed.expires_at ??
          Math.floor(Date.now() / 1000) + refreshed.expires_in;
        token.error = undefined;
      } catch {
        token.error = "RefreshTokenError";
      }

      return token;
    },
    async session({ session, token }) {
      if (token.error) {
        session.error = token.error;
      }
      return session;
    },
  },
});
