import { notFound } from "next/navigation";
import { getMarkdownContent } from "@/app/lib/mark.down";
import MarkdownRenderer from "@/app/components/Mark.down.render";
import RightSidebar from "@/app/components/Right.sidebar";

export async function generateMetadata({ params }) {
  const { topic } = await params;
  const markdownData = getMarkdownContent(topic);

  if (!markdownData) {
    return {
      title: "Topic Not Found",
      description: "The requested React topic could not be found.",
    };
  }

  const title =
    markdownData.frontmatter?.title ||
    topic
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  const description =
    markdownData.frontmatter?.description ||
    `Learn about ${title} in React. Comprehensive guide covering React concepts.`;

  return {
    title: `${title} | React Documentation`,
    description: description,
    openGraph: {
      title: `${title} | React Documentation`,
      description: description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | React Documentation`,
      description: description,
    },
  };
}

export default async function TopicPage({ params }) {
  const { topic } = await params;
  const markdownData = getMarkdownContent(topic);

  if (!markdownData) {
    notFound();
  }

  return (
    <div className="flex flex-1 min-h-screen">
      {/* Main Content */}
      <div className="flex-1 max-w-4xl mx-auto px-8 py-12">
        <MarkdownRenderer content={markdownData.content} />
      </div>

      {/* Right Sidebar - Contents */}
      <RightSidebar content={markdownData.content} />
    </div>
  );
}