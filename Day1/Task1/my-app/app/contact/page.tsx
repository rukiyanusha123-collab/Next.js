
export default function Contact() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f5ed] px-6">
      <div className="text-center">
        <p className="text-sm font-medium uppercase tracking-[4px] text-[#78917d]">
          Get in touch
        </p>

        <h1 className="mt-4 text-4xl font-bold text-[#294b36]">
          Contact Me
        </h1>

        <p className="mt-5 text-lg text-[#68776b]">
          Feel free to contact me through email.
        </p>

        <a
          href="mailto:hello@example.com"
          className="mt-6 inline-block rounded-full bg-[#294b36] px-7 py-3 text-white transition hover:bg-[#3c6349]"
        >
          Send an Email
        </a>
      </div>
    </main>
  );
}
