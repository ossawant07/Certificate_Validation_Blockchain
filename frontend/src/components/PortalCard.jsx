import { useNavigate } from "react-router-dom";

const PortalCard = ({ title, description, path }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(path)}
      className="bg-white rounded-2xl p-6 w-72 cursor-pointer
                 shadow-lg hover:shadow-2xl hover:-translate-y-2
                 transition-all duration-300"
    >
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-gray-600 mb-4">{description}</p>
      <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">
        Enter
      </button>
    </div>
  );
};

export default PortalCard;
