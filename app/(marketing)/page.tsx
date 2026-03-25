import React from "react";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Brain, Sparkles, ScanText, PieChart, FolderTree, FileDown, CheckCircle2 } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      
      {/* 1. NAVBAR */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-20 max-w-6xl items-center justify-between px-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tight transition-transform hover:scale-105">
            <span className="text-3xl">📓</span>
            Journova
          </Link>
          <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-muted-foreground">
            <Link href="#features" className="hover:text-foreground transition-all hover:-translate-y-0.5">Features</Link>
            <Link href="#pricing" className="hover:text-foreground transition-all hover:-translate-y-0.5">Pricing</Link>
            <Link href="#blog" className="hover:text-foreground transition-all hover:-translate-y-0.5">Blog</Link>
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/sign-in">
              <Button variant="ghost" className="hidden sm:inline-flex rounded-full transition-transform hover:scale-105">Sign In</Button>
            </Link>
            <Link href="/sign-up">
              <Button className="rounded-full shadow-lg shadow-primary/20 transition-all hover:scale-105 hover:shadow-primary/40">Get Started Free</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
        {/* Decorative background gradients - using fixed colors so they don't turn into black smudges in light mode */}
        <div className="absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-[60%] w-[1000px] h-[500px] bg-indigo-500/15 blur-[140px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto max-w-5xl px-4 text-center">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 bg-gradient-to-br from-foreground to-foreground/60 bg-clip-text text-transparent transform animate-in fade-in slide-in-from-bottom-6 duration-1000">
            Your journal.<br/>Your moods.<br/>Your story.
          </h1>
          <p className="mx-auto max-w-2xl text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150 fill-mode-both">
            The smartest journaling app with mood intelligence, AI-generated imagery, and deep personal analytics.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-8 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300 fill-mode-both">
            <Link href="/sign-up">
              <Button size="lg" className="h-14 px-10 text-lg rounded-full shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1 transition-all w-full sm:w-auto">Start Journaling Free</Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="h-14 px-10 text-lg rounded-full border-border/60 hover:bg-muted hover:border-foreground/30 hover:-translate-y-1 transition-all w-full sm:w-auto">See How It Works</Button>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground/80 mb-20 animate-in fade-in duration-1000 delay-500 fill-mode-both">
            No credit card required · Free forever plan
          </p>

          {/* Fake Dashboard UI with subtle hover animation */}
          <div className="group relative mx-auto max-w-5xl rounded-2xl border border-border/60 bg-background/50 backdrop-blur-2xl shadow-2xl overflow-hidden aspect-[16/10] sm:aspect-video flex flex-col transition-all duration-700 hover:shadow-xl hover:-translate-y-2 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500 fill-mode-both">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            {/* Fake Header */}
            <div className="h-14 border-b border-border/50 flex items-center px-5 gap-2.5 bg-foreground/5">
              <div className="w-3.5 h-3.5 rounded-full bg-red-400/80" />
              <div className="w-3.5 h-3.5 rounded-full bg-amber-400/80" />
              <div className="w-3.5 h-3.5 rounded-full bg-emerald-400/80" />
            </div>
            {/* Fake Body */}
            <div className="flex flex-1 overflow-hidden">
               {/* Sidebar */}
               <div className="hidden sm:block w-56 border-r border-border/50 p-5 space-y-5 bg-foreground/5">
                 <div className="w-28 h-5 rounded-md bg-foreground/15" />
                 <div className="w-40 h-5 rounded-md bg-foreground/10" />
                 <div className="w-24 h-5 rounded-md bg-foreground/10" />
               </div>
               {/* Main content area */}
               <div className="flex-1 p-8 flex flex-col gap-8">
                 {/* Top row */}
                 <div className="flex gap-6 h-36">
                   <div className="flex-1 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/5 border border-indigo-500/20 flex p-5 flex-col justify-between transition-transform duration-500 group-hover:scale-[1.02]">
                     <div className="w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center text-xl">😄</div>
                     <div>
                       <div className="w-20 h-4 rounded bg-foreground/20 mb-3" />
                       <div className="w-32 h-8 rounded bg-foreground/15" />
                     </div>
                   </div>
                   <div className="flex-1 rounded-xl bg-foreground/5 border border-border/50 flex flex-col justify-center items-center gap-3 transition-transform duration-500 group-hover:scale-[1.02]">
                     <div className="w-full max-w-[70%] h-3 rounded-full bg-foreground/10 overflow-hidden">
                        <div className="w-[65%] h-full rounded-full bg-primary/60 transition-all duration-1000" />
                     </div>
                   </div>
                 </div>
                 {/* Text Area */}
                 <div className="flex-1 rounded-xl bg-foreground/5 border border-border/50 p-6 space-y-5 transition-transform duration-500 group-hover:scale-[1.01]">
                    <div className="w-[45%] h-7 rounded bg-foreground/20" />
                    <div className="w-full h-5 rounded bg-foreground/10" />
                    <div className="w-[92%] h-5 rounded bg-foreground/10" />
                    <div className="w-[65%] h-5 rounded bg-foreground/10" />
                 </div>
               </div>
            </div>
            {/* Overlay Gradient */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background via-background/80 to-transparent" />
          </div>
        </div>
      </section>

      {/* 3. FEATURES SECTION */}
      <section id="features" className="py-32 bg-foreground/[0.02] border-y border-border/40">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Everything you need to journal better</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">Journova is designed to reduce friction and give you deep insights into your mental well-being.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Brain className="w-7 h-7 text-primary" />}
              title="Smart Mood Tracking"
              description="Track emotions with 12 distinct mood options and an intensity slider to understand exactly how you felt."
            />
            <FeatureCard 
              icon={<Sparkles className="w-7 h-7 text-indigo-500" />}
              title="AI Mood Imagery"
              description="Transform your feelings into art. We auto-generate beautiful, abstract images based on your logged mood."
            />
            <FeatureCard 
              icon={<ScanText className="w-7 h-7 text-emerald-500" />}
              title="OCR Diary Scanner"
              description="Prefer pen and paper? Upload a photo of your physical diary and we will extract the text for you."
            />
            <FeatureCard 
              icon={<PieChart className="w-7 h-7 text-orange-500" />}
              title="Deep Analytics"
              description="Visualize your mood trends over time, monitor writing streaks, and discover your emotional patterns."
            />
            <FeatureCard 
              icon={<FolderTree className="w-7 h-7 text-blue-500" />}
              title="Collections & Tags"
              description="Keep your thoughts organized. Sort journals into custom folders and use tags for easy searching later."
            />
            <FeatureCard 
              icon={<FileDown className="w-7 h-7 text-rose-500" />}
              title="Weekly Reports"
              description="Receive beautifully formatted PDF reports summarizing your emotional journey and highlights of the week."
            />
          </div>
        </div>
      </section>

      {/* 4. MOOD SHOWCASE SECTION */}
      <section className="py-32 overflow-hidden relative border-b border-border/40">
        <div className="absolute -left-60 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -right-60 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4 max-w-5xl text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-16">12 moods to capture exactly how you feel</h2>
          
          <div className="flex flex-wrap justify-center gap-5">
            <>
              {[
                { emoji: "😄", label: "Joyful", color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-500 border-yellow-500/20" },
                { emoji: "😊", label: "Content", color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 border-emerald-500/20" },
                { emoji: "😌", label: "Calm", color: "bg-blue-500/10 text-blue-600 dark:text-blue-500 border-blue-500/20" },
                { emoji: "😔", label: "Sad", color: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-500 border-indigo-500/20" },
                { emoji: "😤", label: "Frustrated", color: "bg-orange-500/10 text-orange-600 dark:text-orange-500 border-orange-500/20" },
                { emoji: "😰", label: "Anxious", color: "bg-teal-500/10 text-teal-600 dark:text-teal-500 border-teal-500/20" },
                { emoji: "😡", label: "Angry", color: "bg-red-500/10 text-red-600 dark:text-red-500 border-red-500/20" },
                { emoji: "😴", label: "Tired", color: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20" },
                { emoji: "🤩", label: "Excited", color: "bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-500 border-fuchsia-500/20" },
                { emoji: "🥰", label: "Grateful", color: "bg-pink-500/10 text-pink-600 dark:text-pink-500 border-pink-500/20" },
                { emoji: "😶", label: "Numb", color: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-500 border-zinc-500/20" },
                { emoji: "🌀", label: "Confused", color: "bg-violet-500/10 text-violet-600 dark:text-violet-500 border-violet-500/20" },
              ].map((mood, i) => (
                <div key={i} className={`flex items-center gap-3 px-6 py-4 rounded-full border ${mood.color} bg-background transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-xl cursor-default`}>
                  <span className="text-2xl">{mood.emoji}</span>
                  <span className="font-semibold text-lg">{mood.label}</span>
                </div>
              ))}
            </>
          </div>
        </div>
      </section>

      {/* 5. PRICING SECTION */}
      <section id="pricing" className="py-32 bg-foreground/[0.02]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Simple, honest pricing</h2>
            <p className="text-xl text-muted-foreground">Start for free, upgrade when you need more power.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            {/* Free Plan */}
            <div className="rounded-3xl border border-border/50 bg-background p-10 flex flex-col shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
              <h3 className="text-2xl font-bold mb-3">Free</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-extrabold">$0</span>
                <span className="text-muted-foreground font-medium">/month</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1 text-base text-muted-foreground">
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> Up to 10 journal entries/month</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> 2 collections</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> Basic rich text editor</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> 5 mood options</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> 7-day mood analytics</li>
              </ul>
              <Link href="/sign-up" className="w-full">
                <Button variant="outline" size="lg" className="w-full h-12 rounded-full font-semibold border-border/60 hover:bg-muted">Get Started</Button>
              </Link>
            </div>

            {/* Plus Plan */}
            <div className="rounded-3xl border-2 border-primary bg-background p-10 flex flex-col shadow-2xl shadow-primary/10 relative scale-105 z-10 transition-all duration-500 hover:-translate-y-3 hover:shadow-primary/20">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-sm font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-md">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold mb-3">Plus</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-extrabold">$5</span>
                <span className="text-muted-foreground font-medium">/month</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1 text-base text-muted-foreground">
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> <strong className="text-foreground font-semibold">Unlimited</strong> journal entries</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> All 12 moods + intensity</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> AI mood generated images</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> OCR diary photo uploads</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> Full analytics & Weekly reports</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> Journal lock PIN protection</li>
              </ul>
              <Link href="/sign-up" className="w-full">
                <Button size="lg" className="w-full h-12 rounded-full font-semibold shadow-md hover:shadow-lg transition-all">Upgrade to Plus</Button>
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="rounded-3xl border border-border/50 bg-background p-10 flex flex-col shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
              <h3 className="text-2xl font-bold mb-3">Pro</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-extrabold">$12</span>
                <span className="text-muted-foreground font-medium">/month</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1 text-base text-muted-foreground">
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> Everything in Plus</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> <strong className="text-foreground font-semibold">Unlimited</strong> AI mood images</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> <strong className="text-foreground font-semibold">Unlimited</strong> OCR</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> Custom mood creation</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> AI writing prompts</li>
                <li className="flex gap-3 items-center"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> "On This Day" timezone sync</li>
              </ul>
              <Link href="/sign-up" className="w-full">
                <Button variant="outline" size="lg" className="w-full h-12 rounded-full font-semibold border-border/60 hover:bg-muted">Go Pro</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="py-32 border-y border-border/40 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Loved by journalers worldwide</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard 
              quote="Journova entirely changed how I reflect on my day. The AI generated images really capture exactly what I was feeling when words aren't enough."
              name="Sarah Jenkins"
              role="Creative Writer"
              initials="SJ"
              bgColor="bg-pink-500"
            />
            <TestimonialCard 
              quote="I've kept a physical diary for 10 years, and the OCR scanner makes digitizing my old thoughts effortless. This app is pure magic."
              name="Michael Chang"
              role="Student"
              initials="MC"
              bgColor="bg-blue-500"
            />
            <TestimonialCard 
              quote="The mood analytics completely opened my eyes to my emotional cycles. Being able to track my streaks keeps me accountable."
              name="Elena Rodriguez"
              role="Therapist"
              initials="ER"
              bgColor="bg-emerald-500"
            />
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA SECTION */}
      <section className="py-40 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
        <div className="absolute inset-0 bg-indigo-500/5" />
        <div className="absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-indigo-500/10 blur-[140px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-8">Start your journaling<br/>journey today</h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Join thousands of people who journal smarter with Journova. Understand your emotions, build a habit, and preserve your memories.
          </p>
          <Link href="/sign-up">
            <Button size="lg" className="h-16 px-12 text-xl rounded-full shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-foreground/[0.02] py-16">
        <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-8 text-base text-muted-foreground">
          <div className="flex items-center gap-3 font-bold text-foreground text-xl transition-transform hover:scale-105 cursor-pointer">
            <span className="text-2xl">📓</span> Journova
          </div>
          <div className="flex flex-wrap justify-center gap-8 font-medium">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Contact</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Twitter</Link>
          </div>
          <p>© {new Date().getFullYear()} Journova. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

// Subcomponents

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="group p-8 rounded-3xl border border-border/50 bg-background/50 flex flex-col transition-all duration-500 hover:border-border hover:shadow-xl hover:-translate-y-2">
      <div className="w-14 h-14 rounded-2xl bg-foreground/5 flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:bg-foreground/10">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-muted-foreground leading-relaxed flex-1 text-lg">{description}</p>
    </div>
  );
}

function TestimonialCard({ quote, name, role, initials, bgColor }: { quote: string, name: string, role: string, initials: string, bgColor: string }) {
  return (
    <div className="p-10 rounded-3xl border border-border/50 bg-foreground/[0.03] flex flex-col relative transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:bg-foreground/[0.05]">
      <div className="text-6xl text-primary/10 absolute top-8 right-8 font-serif leading-none">"</div>
      <p className="italic text-muted-foreground mb-10 flex-1 relative z-10 leading-relaxed text-lg">"{quote}"</p>
      <div className="flex items-center gap-5">
        <div className={`w-14 h-14 rounded-full ${bgColor} text-white flex items-center justify-center font-bold text-xl shadow-inner`}>
          {initials}
        </div>
        <div>
          <div className="font-bold text-lg">{name}</div>
          <div className="text-sm font-medium text-muted-foreground">{role}</div>
        </div>
      </div>
    </div>
  );
}
