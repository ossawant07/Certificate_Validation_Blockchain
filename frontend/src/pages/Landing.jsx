import PortalCard from "../components/PortalCard";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-bold mb-10">
        Blockchain Certificate Validation
      </h1>

      <div className="flex gap-6">
        <PortalCard
          title="Admin"
          description="Issue and manage certificates"
          path="/admin"
        />

        <PortalCard
          title="Student"
          description="View your certificates"
          path="/student"
        />

        <PortalCard
          title="Verifier"
          description="Verify certificate authenticity"
          path="/verifier/demo"
        />
      </div>
    </div>
  );
}
