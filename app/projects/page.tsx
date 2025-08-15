import CreateCard from "@/components/create-card";
import { StatusCards } from "@/components/status-cards";

const DashboardPage = () => {
  return (
    <div className="bg-[#F7F7F7] p-3 mt-3 rounded-[10px] overflow-hidden">
      <div className="grid grid-cols-2 pb-10 gap-90">
        <div className="">
          <h1 className="text-3xl">Dashboard</h1>
          <h3 className="text-gray-400">
            Plan, Prioritize and accomplish your tasks with ease
          </h3>
        </div>
        <div className="flex space-x-2 items-center pt-5">
          {/* Modal */}
          <CreateCard />
          <button
            type="button"
            className="hover:bg-green-900 hover:text-white border border-green-900 text-xm font-bold 
                px-4 py-3 text-center inline-flex items-center me-2 mb-2 rounded-[60px]"
          >
            Import Data
          </button>
        </div>
      </div>
      <div
        className="grid grid-cols-4 flex-wrap overflow-x-scroll"
        style={{ width: "calc(100% - 10px)" }}
      >
        <StatusCards />
      </div>
    </div>
  );
};

export default DashboardPage;
