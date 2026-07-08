import Link from 'next/link';
import { ShieldX, ArrowLeft } from 'lucide-react';

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center gap-8 px-4 text-center">
      <div className="flex h-28 w-28 items-center justify-center rounded-[2.5rem] bg-destructive/10">
        <ShieldX className="h-14 w-14 text-destructive" />
      </div>

      <div className="space-y-3">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-destructive">Error 403</p>
        <h1 className="text-4xl font-black tracking-tighter">Unauthorized</h1>
        <p className="max-w-md text-muted-foreground">
          You don't have permission to access this page. Please sign in with an account that has the required role.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-2xl border border-border px-6 py-3 text-sm font-black uppercase tracking-widest transition-all hover:bg-muted"
        >
          <ArrowLeft className="h-4 w-4" />
          Go Home
        </Link>
        <Link
          href="/login"
          className="rounded-2xl bg-foreground px-6 py-3 text-sm font-black uppercase tracking-widest text-background transition-all hover:bg-primary"
        >
          Sign In
        </Link>
      </div>
    </div>
  );
}
