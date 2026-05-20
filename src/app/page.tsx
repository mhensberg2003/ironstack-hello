export default function Home() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center p-8 gap-6 bg-zinc-950 text-zinc-100">
            <h1 className="text-6xl font-semibold tracking-tight">
                Hello from ironstack
            </h1>
            <p className="text-zinc-400 text-lg max-w-xl text-center">
                This Next.js app was built on a Hetzner box in Falkenstein and
                is being served by Caddy with a Let&apos;s Encrypt cert. No US
                clouds in the data path. New deploy here
            </p>
            <p className="text-zinc-500 text-sm font-mono">
                deployed at {new Date().toISOString().split("T")[0]}
            </p>
        </main>
    );
}
