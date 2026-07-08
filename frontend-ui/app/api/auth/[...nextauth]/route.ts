import NextAuth, { type NextAuthOptions } from "next-auth";
import KeycloakProvider from "next-auth/providers/keycloak";

export const authOptions: NextAuthOptions = {
  providers: [
    KeycloakProvider({
      clientId: process.env.KEYCLOAK_ID!,
      clientSecret: process.env.KEYCLOAK_SECRET!,
      issuer: process.env.KEYCLOAK_ISSUER!,
    }),
  ],
  callbacks: {
    async jwt({ token, account, profile }: any) {
      if (account?.access_token) {
        token.accessToken = account.access_token;
      }
      
      // Extract roles from Keycloak profile/token
      if (profile) {
        // Realm roles
        const realmRoles = (profile as any).realm_access?.roles || [];
        // Resource (client) roles
        const resourceRoles = (profile as any).resource_access?.[process.env.KEYCLOAK_ID!]?.roles || [];
        
        token.roles = [...new Set([...realmRoles, ...resourceRoles])];
      }

      return token;
    },
    async session({ session, token }: any) {
      session.accessToken = token.accessToken;
      session.roles = token.roles || [];
      return session;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
