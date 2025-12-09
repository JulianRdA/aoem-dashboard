import { NextResponse } from "next/server";

export function middleware(req) {
  const { pathname } = req.nextUrl;

  // 1) LIBERA OVERLAYS E ARQUIVOS ESTÁTICOS
  if (
    pathname.startsWith("/overlay") || // overlays
    pathname.startsWith("/_next") || // js, css, etc
    pathname.startsWith("/favicon.ico") || // favicon
    pathname.startsWith("/public") // só por garantia
  ) {
    return NextResponse.next();
  }

  // 2) ROTAS PÚBLICAS (SEM LOGIN)
  const publicRoutes = ["/login"];
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  // 3) CHECA SE TEM COOKIE DE AUTENTICAÇÃO
  const token = req.cookies.get("firebaseToken")?.value;

  // Se não tiver token, manda pro login
  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  // 4) Se tiver token, segue normal
  return NextResponse.next();
}

// Aplica middleware em tudo, exceto estáticos básicos
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
