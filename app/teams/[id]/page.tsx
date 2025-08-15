import TeamForm from "@/components/team-form";
import { getTeam } from "@/lib/http-api";

const EditTeam = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  const team = await getTeam(id);

  return (
    <div className="w-[600px] m-auto mt-6 mb-6">
      <TeamForm team={team} method="PATCH" />;
    </div>
  );
};

export default EditTeam;
