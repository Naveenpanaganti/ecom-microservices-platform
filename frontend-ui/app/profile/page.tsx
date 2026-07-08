"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { User, Mail, Shield, LogOut, Package, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!session) {
    router.push("/login");
    return null;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/" className="mb-8 flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors">
        <ArrowLeft className="h-4 w-4" />
        Back to Shopping
      </Link>

      <div className="mb-12">
        <h1 className="text-5xl font-black tracking-tighter text-foreground sm:text-6xl uppercase">Account</h1>
        <p className="mt-2 text-sm font-bold text-muted-foreground">Manage your profile and security settings</p>
      </div>

      <div className="grid gap-8 md:grid-cols-12">
        {/* Profile Card */}
        <div className="md:col-span-8 space-y-8">
          <div className="rounded-[2.5rem] border border-border bg-card p-8 premium-shadow">
            <div className="mb-8 flex items-center gap-6">
              <div className="h-20 w-20 flex items-center justify-center rounded-3xl bg-primary/10 text-primary">
                 <User className="h-10 w-10" />
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-tight">{session.user?.name}</h2>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span className="text-sm font-medium">{session.user?.email}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 border-t border-border pt-8">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Assigned Roles</h3>
              <div className="flex flex-wrap gap-2">
                {session.roles && session.roles.length > 0 ? (
                  session.roles.map((role) => (
                    <div key={role} className="flex items-center gap-2 rounded-xl bg-muted px-4 py-2 text-[10px] font-black uppercase tracking-widest">
                       <Shield className="h-3 w-3 text-primary" />
                       {role}
                    </div>
                  ))
                ) : (
                  <span className="text-xs font-bold text-muted-foreground italic">No roles assigned.</span>
                )}
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
             <Link href="/orders" className="flex flex-col gap-4 rounded-[2rem] border border-border bg-card p-8 transition-all hover:premium-shadow">
                <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-muted">
                   <Package className="h-6 w-6 text-foreground" />
                </div>
                <div>
                   <h4 className="font-black uppercase tracking-widest">Order History</h4>
                   <p className="text-xs font-medium text-muted-foreground mt-1">Track your active and past orders</p>
                </div>
             </Link>
             <button
               onClick={() => signOut({ callbackUrl: "/" })}
               className="flex flex-col gap-4 rounded-[2rem] border border-destructive/20 bg-destructive/5 p-8 transition-all hover:bg-destructive/10 group"
             >
                <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-destructive/10 group-hover:bg-destructive group-hover:text-white transition-colors">
                   <LogOut className="h-6 w-6" />
                </div>
                <div className="text-left">
                   <h4 className="font-black uppercase tracking-widest text-destructive">Sign Out</h4>
                   <p className="text-xs font-medium text-destructive/60 mt-1">Safely exit your current session</p>
                </div>
             </button>
          </div>
        </div>

        {/* Info Column */}
        <div className="md:col-span-4">
           <div className="rounded-[2rem] bg-foreground p-8 text-background premium-shadow">
              <h3 className="text-sm font-black uppercase tracking-widest mb-4">Security</h3>
              <p className="text-xs font-medium leading-relaxed opacity-60">
                Your account is protected by Keycloak SSO. All authentication data is encrypted and managed through our secure microservices gateway.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
