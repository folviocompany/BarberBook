import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import sql from "./db";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Senha", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const rows = await sql`
          SELECT id, slug, name, owner_email, password_hash
          FROM barbearias
          WHERE owner_email = ${credentials.email}
            AND active = true
        `;

        const barbearia = rows[0];
        if (!barbearia) return null;

        const valid = bcrypt.compareSync(
          credentials.password,
          barbearia.password_hash
        );
        if (!valid) return null;

        return {
          id: String(barbearia.id),
          email: barbearia.owner_email,
          name: barbearia.name,
          slug: barbearia.slug,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.barbeariaId = user.id;
        token.slug = (user as any).slug;
      }
      return token;
    },
    session({ session, token }) {
      session.barbeariaId = token.barbeariaId as string;
      session.slug = token.slug as string;
      return session;
    },
  },
  pages: { signIn: "/login" },
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt" },
};
