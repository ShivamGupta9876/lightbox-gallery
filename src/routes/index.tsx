import { createFileRoute } from "@tanstack/react-router";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Field Notes — Image Gallery" },
      {
        name: "description",
        content:
          "Explore a responsive collection of photographs with category filters, smooth transitions, and a full-screen viewer.",
      },
      { property: "og:title", content: "Field Notes — Image Gallery" },
      {
        property: "og:description",
        content:
          "Explore a responsive collection of photographs with category filters, smooth transitions, and a full-screen viewer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <iframe
        className="gallery-frame"
        src="/gallery-submission/index.html"
        title="Field Notes image gallery"
      />
    </main>
  );
}
