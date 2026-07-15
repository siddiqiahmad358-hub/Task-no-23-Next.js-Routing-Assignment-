type BlogProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function BlogDetails({ params }: BlogProps) {
  const { slug } = await params;

  return (
    <div className="text-center mt-10">
      <h1 className="text-4xl font-bold">
        Blog: {slug}
      </h1>
    </div>
  );
}