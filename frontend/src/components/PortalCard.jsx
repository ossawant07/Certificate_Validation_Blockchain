import { useNavigate } from "react-router-dom";
import { ArrowRight, LayoutPanelLeft } from "lucide-react";

export default function PortalCard({ title, description, path, icon: Icon = LayoutPanelLeft }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(path)}
      className="bg-white rounded-2xl p-8 cursor-pointer
                 border border-gray-100 shadow-sm
                 hover:shadow-xl hover:-translate-y-1 hover:border-indigo-100
                 transition-all duration-300 flex flex-col h-full group"
    >
      <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-6 h-6 text-indigo-600" />
      </div>
      <h2 className="text-xl font-bold mb-3 text-gray-900">
        {title}
      </h2>

      <p className="text-gray-500 mb-8 flex-1 leading-relaxed text-sm">{description}</p>

      <div className="flex items-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700 mt-auto">
        Access Portal
        <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  );
}