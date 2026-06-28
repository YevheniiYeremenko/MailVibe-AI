"use client";

import { useSession, signOut } from "next-auth/react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, User, Settings, CreditCard } from "lucide-react";
import Link from "next/link";
import { SessionProvider } from "next-auth/react";

function ProfileContent() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div className="flex-1 flex items-center justify-center min-h-[50vh]">Loading...</div>;
  }

  if (!session) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
        <h2 className="text-2xl font-bold mb-4">You are not logged in</h2>
        <Link href="/auth/signin">
          <Button>Sign In</Button>
        </Link>
      </div>
    );
  }

  return (
    <main className="flex-1 container px-4 md:px-6 py-12 max-w-4xl mx-auto">
      <div className="flex flex-col gap-8 md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-2">
          <div className="flex items-center gap-4 p-4 border border-white/10 rounded-xl bg-white/5 mb-6">
            <Avatar className="h-12 w-12 border-2 border-primary">
              <AvatarImage src={session.user?.image || ""} alt={session.user?.name || "User"} />
              <AvatarFallback>{session.user?.name?.charAt(0) || "U"}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-sm">{session.user?.name}</p>
              <p className="text-xs text-muted-foreground truncate w-32">{session.user?.email}</p>
            </div>
          </div>
          
          <nav className="flex flex-col gap-1">
            <Button variant="secondary" className="justify-start bg-white/10">
              <User className="mr-2 h-4 w-4" /> Account
            </Button>
            <Link href="/pricing">
              <Button variant="ghost" className="justify-start w-full">
                <CreditCard className="mr-2 h-4 w-4" /> Subscription
              </Button>
            </Link>
            <Button variant="ghost" className="justify-start">
              <Settings className="mr-2 h-4 w-4" /> Preferences
            </Button>
            <Button 
              variant="ghost" 
              className="justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={() => signOut({ callbackUrl: "/" })}
            >
              <LogOut className="mr-2 h-4 w-4" /> Sign Out
            </Button>
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1 space-y-6">
          <Card className="glass-card border-white/10 bg-white/5">
            <CardHeader>
              <CardTitle>Account Details</CardTitle>
              <CardDescription>Manage your personal information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-medium">{session.user?.name || "Not provided"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{session.user?.email || "Not provided"}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card border-white/10 bg-white/5">
            <CardHeader>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>You are currently on the Starter plan.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 border border-white/10 rounded-lg bg-black/20">
                <div>
                  <p className="font-semibold">Starter Plan (Free)</p>
                  <p className="text-sm text-muted-foreground">10 emails / month</p>
                </div>
                <Link href="/pricing">
                  <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-white">
                    Upgrade
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}

export default function Profile() {
  return (
    <div className="flex min-h-screen flex-col bg-background selection:bg-primary/30">
      <Navbar />
      <SessionProvider>
        <ProfileContent />
      </SessionProvider>
      <Footer />
    </div>
  );
}
