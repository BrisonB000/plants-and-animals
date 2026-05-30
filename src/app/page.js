import Link from "next/link";

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold">
        Welcome to Nature World
      </h1>

      <p className="mt-4">
        Explore plants and animals.
      </p>

      <div className="mt-6 space-x-4">
        <Link href="/plants" className="text-blue-600 underline">
          Go to Plants
        </Link>

        <Link href="/animals" className="text-blue-600 underline">
          Go to Animals
        </Link>
      </div>
    </main>
  );
}