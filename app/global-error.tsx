'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col items-center justify-center min-h-screen bg-white text-black font-sans p-8">
        <h2 className="text-xl font-bold tracking-widest uppercase mb-4 text-primary">
          Something went wrong
        </h2>
        <button
          onClick={() => reset()}
          className="border border-black px-6 py-2 text-xs tracking-wider uppercase font-bold hover:bg-black hover:text-white transition-colors"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
