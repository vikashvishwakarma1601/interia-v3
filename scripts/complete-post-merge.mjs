#!/usr/bin/env node
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const middleware = `import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { signToken, verifyToken } from "@/lib/auth/session";

const SAAS_PROTECTED_PREFIX = "/dashboard";
const INTERIA_PROTECTED_PREFIXES = ["/homeowner", "/designer/onboarding"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get("session");

  const isSaasProtected = pathname.startsWith(SAAS_PROTECTED_PREFIX);
  const isInteriaProtected = INTERIA_PROTECTED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  if (isSaasProtected && !sessionCookie) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  if (isInteriaProtected && !sessionCookie) {
    const signIn = new URL("/sign-in", request.url);
    signIn.searchParams.set("redirect", pathname);
    return NextResponse.redirect(signIn);
  }

  let response = NextResponse.next();

  if (sessionCookie && request.method === "GET") {
    try {
      const parsed = await verifyToken(sessionCookie.value);
      const expiresInOneDay = new Date(Date.now() + 24 * 60 * 60 * 1000);

      response.cookies.set({
        name: "session",
        value: await signToken({
          ...parsed,
          expires: expiresInOneDay.toISOString(),
        }),
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        expires: expiresInOneDay,
      });
    } catch (error) {
      console.error("Error updating session:", error);
      response.cookies.delete("session");
      if (isSaasProtected || isInteriaProtected) {
        return NextResponse.redirect(new URL("/sign-in", request.url));
      }
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
`;

writeFileSync(resolve(ROOT, "src", "middleware.ts"), middleware);
console.log("Wrote src/middleware.ts");

const pkgPath = resolve(ROOT, "package.json");
const base = existsSync(pkgPath)
  ? JSON.parse(readFileSync(pkgPath, "utf8"))
  : { private: true };

const merged = {
  ...base,
  name: base.name ?? "saas-starter-interia",
  scripts: {
    dev: "next dev --turbopack",
    build: "next build",
    start: "next start",
    lint: "eslint .",
    typecheck: "tsc --noEmit",
    "db:setup": "npx tsx src/lib/db/setup.ts",
    "db:seed": "npx tsx src/lib/db/seed.ts",
    "db:generate": "drizzle-kit generate",
    "db:migrate": "drizzle-kit migrate",
    "db:studio": "drizzle-kit studio",
    ...(base.scripts ?? {}),
  },
  dependencies: {
    ...(base.dependencies ?? {}),
    "@tanstack/react-query": "^5.101.2",
    "@tanstack/react-query-devtools": "^5.91.3",
    "@phosphor-icons/react": "^2.1.10",
    "@hookform/resolvers": "^5.2.2",
    "@base-ui/react": "^1.3.0",
    axios: "^1.13.6",
    "date-fns": "^4.1.0",
    "input-otp": "^1.4.2",
    "lodash-es": "^4.17.23",
    "next-themes": "^0.4.6",
    "react-day-picker": "^9.14.0",
    "react-hook-form": "^7.80.0",
    sonner: "^2.0.7",
    swr: "^2.3.3",
    zustand: "^5.0.11",
    bcryptjs: "^3.0.2",
    dotenv: "^16.5.0",
    "drizzle-orm": "^0.43.1",
    jose: "^6.0.11",
    postgres: "^3.4.5",
    stripe: "^18.1.0",
    "server-only": "^0.0.1",
  },
  devDependencies: {
    ...(base.devDependencies ?? {}),
    "drizzle-kit": "^0.31.1",
    eslint: "^9.39.1",
    "eslint-config-next": "^15.3.3",
    typescript: "^5.9.3",
  },
};

writeFileSync(pkgPath, `${JSON.stringify(merged, null, 2)}\n`);
console.log("Updated package.json");

const tsconfig = {
  compilerOptions: {
    target: "ES2017",
    lib: ["dom", "dom.iterable", "esnext"],
    allowJs: true,
    skipLibCheck: true,
    strict: true,
    noEmit: true,
    esModuleInterop: true,
    module: "esnext",
    moduleResolution: "bundler",
    resolveJsonModule: true,
    isolatedModules: true,
    jsx: "preserve",
    incremental: true,
    plugins: [{ name: "next" }],
    baseUrl: ".",
    paths: {
      "@/api/*": ["src/api/*"],
      "@/hooks/*": ["src/hooks/*"],
      "@/store/*": ["src/store/*"],
      "@/constants/*": ["src/constants/*"],
      "@/lib/*": ["src/lib/*"],
      "@/providers/*": ["src/providers/*"],
      "@/components/*": ["src/components/*"],
      "@/modules/*": ["src/modules/*"],
      "@/mocks/*": ["src/mocks/*"],
      "@/schemas/*": ["src/schemas/*"],
      "@/styles/*": ["src/styles/*"],
      "@/types/*": ["src/types/*"],
      "@/*": ["src/*", "./*"],
    },
  },
  include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  exclude: ["node_modules"],
};

writeFileSync(resolve(ROOT, "tsconfig.json"), `${JSON.stringify(tsconfig, null, 2)}\n`);
console.log("Wrote tsconfig.json");

const drizzle = `import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/lib/db/schema.ts',
  out: './src/lib/db/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.POSTGRES_URL!,
  },
});
`;

writeFileSync(resolve(ROOT, "drizzle.config.ts"), drizzle);
console.log("Wrote drizzle.config.ts");

try {
  execSync("npm install", { cwd: ROOT, stdio: "inherit" });
  execSync("npm run build", { cwd: ROOT, stdio: "inherit" });
} catch (e) {
  console.error("Install/build failed — run manually in this directory.");
  process.exit(1);
}