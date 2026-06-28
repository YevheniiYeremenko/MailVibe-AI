import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { Mail, Zap, Target, Sparkles, ChevronRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background selection:bg-primary/30">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32 md:pt-32 md:pb-40 lg:pt-40 lg:pb-48">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
          <div className="container relative px-4 md:px-6 flex flex-col items-center text-center">
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-primary mb-8 backdrop-blur-md">
              <Sparkles className="mr-2 h-4 w-4" />
              <span className="text-white/80">AI-Powered Email Generation</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl mx-auto">
              Write professional emails in <span className="text-gradient">seconds</span>, not minutes.
            </h1>
            <p className="mt-6 max-w-[600px] text-lg md:text-xl text-muted-foreground mx-auto">
              MailVibe AI understands your intent and crafts the perfect email with the right tone and length. Never stare at a blank draft again.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link href="/auth/signin" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-base bg-primary hover:bg-primary/90 text-white shadow-[0_0_40px_-10px_rgba(153,51,255,0.6)]">
                  Start Generating Free
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#features" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-md">
                  See how it works
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-black/20 border-y border-white/5">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Everything you need to master your inbox
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Our AI model is fine-tuned to write highly converting, polite, and effective emails.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="glass-card p-6 border-white/10 bg-white/5">
                <Zap className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Lightning Fast</h3>
                <p className="text-muted-foreground">Generate complete emails in less than 2 seconds. Reclaim hours of your day.</p>
              </Card>
              <Card className="glass-card p-6 border-white/10 bg-white/5">
                <Target className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Perfect Tone</h3>
                <p className="text-muted-foreground">Choose from professional, casual, persuasive, or urgent tones to match your needs.</p>
              </Card>
              <Card className="glass-card p-6 border-white/10 bg-white/5">
                <Mail className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Any Context</h3>
                <p className="text-muted-foreground">From sales outreach to internal updates, just provide a brief topic and we do the rest.</p>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24">
          <div className="container px-4 md:px-6 max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">Frequently Asked Questions</h2>
            </div>
            <Accordion className="w-full">
              <AccordionItem value="item-1" className="border-white/10">
                <AccordionTrigger className="text-lg">What AI model do you use?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  We use state-of-the-art models via OpenRouter to ensure the highest quality generation, giving you the best results for email copywriting.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-white/10">
                <AccordionTrigger className="text-lg">Is there a free tier?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Yes, you can generate up to 10 emails per month for free. Upgrade to Premium for unlimited generations.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border-white/10">
                <AccordionTrigger className="text-lg">Do you store my generated emails?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  No, we respect your privacy. We do not store the content of your generated emails on our servers after they are delivered to you.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/10"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent"></div>
          <div className="container relative px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-6">Ready to transform your communication?</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Join thousands of professionals who have upgraded their email game with MailVibe AI.
            </p>
            <Link href="/auth/signin">
              <Button size="lg" className="h-14 px-10 text-lg bg-primary hover:bg-primary/90 text-white shadow-[0_0_50px_-12px_rgba(153,51,255,0.8)]">
                Get Started Now
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
