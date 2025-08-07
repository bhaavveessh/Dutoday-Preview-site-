export default function PostPage({ params }: { params: { slug: string } }) {
  return (
    <div className="px-4 md:px-8 lg:px-16 py-10 prose dark:prose-invert">
      <h1 className="text-3xl font-bold">Post: {params.slug.replaceAll("-", " ")}</h1>
      <p>Content coming soon. This is where the rich editor output will render.</p>
    </div>
  );
}
