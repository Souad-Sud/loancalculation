// This proxy calls my updateSession() function it acts as a bridge between Next.js and my Supabase session helper. 
// So having the updateSession() function in lib/supabase/proxy.ts not automatically executed by Next.js just because it exists
// so in the root-level proxy.ts tells Next.js to run it on incoming requests and reresh the cookies
// proxy.ts as a security and session-maintenance checkpoint between the user's browser and your Next.js application.
import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};