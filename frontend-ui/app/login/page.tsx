"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ShieldCheck, ArrowRight, LayoutGrid, Zap } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) {
      router.push("/");
    }
  }, [session, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="relative w-full max-w-5xl overflow-hidden rounded-[2.5rem] border border-border bg-card shadow-2xl lg:flex">
        {/* Left Side - Visual/Marketing */}
        <div className="hidden w-1/2 bg-foreground p-12 text-background lg:flex lg:flex-col lg:justify-between">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary text-primary-foreground">
                 <span className="text-xl font-black">E</span>
              </div>
              <span className="text-2xl font-black tracking-tighter">SHOP</span>
            </Link>
            
            <h2 className="text-5xl font-black leading-none tracking-tighter">
              ACCESS THE <br />
              <span className="text-primary">PREMIUM</span> <br />
              EXPERIENCE.
            </h2>
            <p className="max-w-xs text-sm font-bold opacity-60 leading-relaxed">
              Join our exclusive community and get early access to the latest collections and personalized deals.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md">
                 <Zap className="h-5 w-5 text-primary" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest">Lightning Fast Checkout</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md">
                 <LayoutGrid className="h-5 w-5 text-primary" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest">Exclusive Collections</p>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full p-12 lg:w-1/2">
          <div className="mx-auto max-w-sm">
            <div className="mb-12">
               <h1 className="text-3xl font-black tracking-tighter uppercase">Sign In</h1>
               <p className="mt-2 text-sm font-bold text-muted-foreground">Welcome back to E-Shop.</p>
            </div>

            <div className="space-y-6">
              <button
                onClick={() => signIn("keycloak")}
                className="group relative flex w-full items-center justify-center gap-3 rounded-2xl bg-foreground py-5 text-sm font-black uppercase tracking-widest text-background transition-all hover:bg-primary hover:text-primary-foreground active:scale-95 shadow-xl"
              >
                Sign in with Keycloak
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>

              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">
                  <span className="bg-card px-4">Secure Access</span>
                </div>
              </div>

              <div className="space-y-4 rounded-2xl bg-muted/50 p-6">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <p className="text-[10px] font-black uppercase tracking-widest">Enterprise Security</p>
                </div>
                <p className="text-[10px] leading-relaxed text-muted-foreground font-medium">
                  We use industry-standard SSO to protect your data. Your credentials are never stored on our servers.
                </p>
              </div>

              <p className="mt-8 text-center text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                Don't have an account? <span className="text-primary cursor-pointer hover:underline">Contact Admin</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
