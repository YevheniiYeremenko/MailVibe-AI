import { NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID || "mock-github-id",
      clientSecret: process.env.GITHUB_SECRET || "mock-github-secret",
    }),
    CredentialsProvider({
      name: "Mock Account",
      credentials: {
        username: { label: "Username (any)", type: "text", placeholder: "admin" },
        password: { label: "Password (any)", type: "password", placeholder: "password" }
      },
      async authorize(credentials) {
        // Mock authorization
        return {
          id: "1",
          name: credentials?.username || "Admin",
          email: `${credentials?.username || "admin"}@example.com`,
          image: "https://github.com/shadcn.png"
        };
      }
    })
  ],
  pages: {
    signIn: "/auth/signin",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET || "fallback-secret-for-mvp-only",
};
