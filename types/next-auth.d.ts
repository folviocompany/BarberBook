import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    barbeariaId: string;
    slug: string;
  }
  interface User {
    slug: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    barbeariaId: string;
    slug: string;
  }
}
