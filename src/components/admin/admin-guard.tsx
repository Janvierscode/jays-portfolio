"use client";

import { LogIn, ShieldCheck } from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase/client";

export function AdminGuard({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (!hasSupabaseConfig()) {
    return (
      <AdminSetupNotice />
    );
  }

  if (loading) {
    return (
      <div className="grid min-h-[60vh] place-items-center text-muted-foreground">
        Checking secure admin session...
      </div>
    );
  }

  if (!session) {
    return <AdminLogin />;
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between rounded-xl border border-border/70 bg-card/55 p-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="size-5 text-primary" />
          <div>
            <p className="text-sm font-medium">Authenticated admin session</p>
            <p className="text-xs text-muted-foreground">{session.user.email}</p>
          </div>
        </div>
        <Button
          variant="outline"
          onClick={async () => {
            const supabase = getSupabaseBrowserClient();
            await supabase?.auth.signOut();
            toast.success("Signed out.");
          }}
        >
          Sign out
        </Button>
      </div>
      {children}
    </div>
  );
}

function AdminLogin() {
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "");
    const password = String(form.get("password") || "");
    const supabase = getSupabaseBrowserClient();

    if (!supabase) return;

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Welcome back.");
    }
  }

  return (
    <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center">
      <form onSubmit={onSubmit} className="glass-panel grid w-full gap-5 rounded-xl p-6">
        <div>
          <p className="text-sm text-primary">Admin Studio</p>
          <h1 className="mt-2 text-3xl font-semibold">Sign in</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Protected by Supabase Auth and database RLS.
          </p>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="admin-email">Email</Label>
          <Input id="admin-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="admin-password">Password</Label>
          <Input id="admin-password" name="password" type="password" autoComplete="current-password" required />
        </div>
        <Button type="submit" disabled={loading}>
          <LogIn className="size-4" />
          {loading ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </div>
  );
}

function AdminSetupNotice() {
  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-border/70 bg-card/55 p-6">
      <p className="text-sm text-primary">Supabase not configured</p>
      <h1 className="mt-2 text-3xl font-semibold">Connect Supabase to unlock the admin studio.</h1>
      <p className="mt-4 leading-7 text-muted-foreground">
        Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`,
        run the SQL schema, then create an admin user in Supabase Auth.
      </p>
    </div>
  );
}
