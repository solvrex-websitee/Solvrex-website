import { BlogsIndex, pageMetadata } from "@solvrex/ui";

export const metadata = pageMetadata({
  title: "Blogs | AI, Technology & Customer Experience Insights | Solvrex",
  description:
    "Read Solvrex blogs on AI chatbots, digital customer experience, technology consulting, and practical business enablement.",
  path: "/blogs",
});

export default function Page() {
  return <BlogsIndex />;
}
