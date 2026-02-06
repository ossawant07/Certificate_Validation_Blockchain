import PortalCard from "../components/PortalCard";

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100
                    flex flex-col items-center justify-center px-6">

      <h1 className="text-4xl font-bold mb-3 text-gray-800">
        Certificate Validation System
      </h1>

      <p className="text-gray-600 mb-10 text-center">
        Blockchain based student certificate verification with QR code
      </p>

      <div className="flex gap-8 flex-wrap justify-center">
        <PortalCard
          title="Admin Portal"
          description="Register students and issue certificates"
          path="/admin"
        />
        <PortalCard
          title="Student Portal"
          description="View and download issued certificates"
          path="/student"
        />
        <PortalCard
          title="Verifier Portal"
          description="Verify certificates using QR code"
          path="/verifier"
        />
      </div>
    </div>
  );
};

export default Landing;
