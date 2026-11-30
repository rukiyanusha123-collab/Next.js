
export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f5ed] px-6">
      <div className="text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[4px] text-[#78917d]">
          My First Next.js Project
        </p>

        <h1 className="text-5xl font-bold tracking-tight text-[#294b36] md:text-7xl">
          Welcome to
          <br />
          <span className="text-[#62816a]">My Website</span>
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-lg leading-8 text-[#68776b]">
          Hello! I am learning Next.js and building my first website
          using App Router.
        </p>

        <p className="mt-10 text-sm text-[#89958b]">
          Learning • Building • Growing 🌱
        </p>
      </div>
    </main>
  );
}
