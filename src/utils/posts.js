// Each post is a Markdown file in src/posts. The file name becomes the link,
// e.g. src/posts/my-first-post.md opens at /blog/my-first-post
const files = import.meta.glob("../posts/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
});

const parsePost = (path, file) => {
    const slug = path.split("/").pop().replace(".md", "");
    const [, header = "", content = file] =
        file.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/) || [];

    const details = {};
    header.split(/\r?\n/).forEach((line) => {
        const colon = line.indexOf(":");
        if (colon > 0) {
            details[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
        }
    });

    return {
        slug,
        title: details.title || slug,
        date: details.date || "",
        category: details.category || "",
        summary: details.summary || "",
        content,
        minutes: Math.max(1, Math.round(content.split(/\s+/).length / 200)),
    };
};

// Newest first
const posts = Object.entries(files)
    .map(([path, file]) => parsePost(path, file))
    .sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (date) =>
    date
        ? new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : "";

export default posts;
