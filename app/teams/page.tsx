import CreateTeam from "@/components/create-team";
import { TeamDataTable } from "@/components/team-data-table";
import { prismadb } from "@/lib/db";
import React from "react";

const TeamPage = async () => {
  const data = await prismadb.team.findMany();

  const teams = data.map((team) => {
    return {
      id: team.id,
      user: {
        name: team.name,
        email: team.email,
      },
      officeTime: team.officeTime,
      productive: team.productive,
      realEarning: team.realEarning,
      imageUrl: team.imageUrl,
    };
  });

  return (
    <div className="flex flex-col w-full p-6">
      <div className="flex justify-between w-full">
        <h3 className="font-bold text-2xl">Team Members</h3>
        <CreateTeam />
      </div>
      <TeamDataTable teams={teams} />
    </div>
  );
};

export default TeamPage;
