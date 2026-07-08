import Link from 'next/link';
import { ArrowLeft, SearchX } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center gap-8 px-4 text-center">
      <div className="relative">
        <p className="text-[140px] font-black leading-none tracking-tighter text-muted/30 select-none sm:text-[200px]">
          404
        </p>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-muted">
            <SearchX className="h-12 w-12 text-muted-foreground/50" />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h1 className="text-3xl font-black tracking-tighter">Page Not Found</h1>
        <p className="max-w-md text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
      </div>

      <Link
        href="/"
        className="flex items-center gap-3 rounded-2xl bg-foreground px-8 py-4 text-sm font-black uppercase tracking-widest text-background transition-all hover:bg-primary hover:text-primary-foreground active:scale-95"
      >
        <ArrowLeft className="h-4 w-4" />
        Back Home
      </Link>
    </div>
  );
}
