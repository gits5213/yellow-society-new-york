import { withBasePath } from "@/config/site";

export default function IndexPage() {
  const destination = withBasePath("/en/");
  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <meta httpEquiv="refresh" content={`0; url=${destination}`} />
      <p className="text-lg">
        <a className="font-semibold text-green underline" href={destination}>
          Yellow Society New York
        </a>
      </p>
    </main>
  );
}
