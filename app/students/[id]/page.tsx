type StudentProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function StudentDetails({
  params,
}: StudentProps) {
  const { id } = await params;

  return (
    <div className="text-center mt-10">
      <h1 className="text-4xl font-bold">
        Student ID: {id}
      </h1>
    </div>
  );
}