import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight mb-4">Journova</h1>
      <p className="text-xl text-muted-foreground mb-8 max-w-lg">
        The smartest, most personal journal you'll ever keep. Combine powerful writing with mood intelligence and AI.
      </p>
      <div className="flex gap-4">
        <Link href="/sign-up" className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium">Get Started Free</Link>
        <Link href="/sign-in" className="px-6 py-3 bg-secondary text-secondary-foreground rounded-md font-medium">Sign In</Link>
      </div>
    </div>
  );
}
