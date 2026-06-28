import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

export default function Pricing() {
  return (
    <div className="flex min-h-screen flex-col bg-background selection:bg-primary/30">
      <Navbar />
      
      <main className="flex-1 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
        
        <div className="container relative px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl mb-4">Simple, transparent pricing</h1>
            <p className="text-xl text-muted-foreground">
              Choose the plan that fits your needs. Upgrade anytime to unlock more power.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <Card className="glass-card border-white/10 bg-white/5 relative overflow-hidden flex flex-col">
              <CardHeader>
                <CardTitle className="text-2xl">Starter</CardTitle>
                <CardDescription>Perfect for occasional emails.</CardDescription>
                <div className="mt-4 flex items-baseline text-4xl font-extrabold">
                  $0
                  <span className="ml-1 text-xl font-medium text-muted-foreground">/mo</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  <li className="flex items-center">
                    <Check className="mr-2 h-5 w-5 text-primary" />
                    <span>10 generated emails per month</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-5 w-5 text-primary" />
                    <span>Basic professional tone</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-5 w-5 text-primary" />
                    <span>Standard support</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/auth/signin" className="w-full">
                  <Button variant="outline" className="w-full border-white/10 bg-white/5 hover:bg-white/10">Get Started</Button>
                </Link>
              </CardFooter>
            </Card>

            {/* Premium Plan */}
            <Card className="glass-card border-primary/50 bg-primary/10 relative overflow-hidden flex flex-col transform md:-translate-y-4 shadow-[0_0_50px_-12px_rgba(153,51,255,0.4)]">
              <div className="absolute top-0 right-0 rounded-bl-xl bg-primary px-3 py-1 text-xs font-medium text-white">
                Most Popular
              </div>
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Pro</CardTitle>
                <CardDescription>For professionals who write daily.</CardDescription>
                <div className="mt-4 flex items-baseline text-4xl font-extrabold">
                  $12
                  <span className="ml-1 text-xl font-medium text-muted-foreground">/mo</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  <li className="flex items-center">
                    <Check className="mr-2 h-5 w-5 text-primary" />
                    <span className="font-medium">Unlimited emails</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-5 w-5 text-primary" />
                    <span>All tones and lengths unlocked</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-5 w-5 text-primary" />
                    <span>Priority generation speed</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="mr-2 h-5 w-5 text-primary" />
                    <span>24/7 Priority support</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/auth/signin" className="w-full">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white">Upgrade to Pro</Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
