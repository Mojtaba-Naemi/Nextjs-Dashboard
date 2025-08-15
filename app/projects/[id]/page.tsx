import ProjectForm from "@/components/project-form";
import { getProject } from "@/lib/http-api";

interface ProjectProps {
  params: {
    id: string;
  };
}
const ProjectPage = async (props: ProjectProps) => {
  const { params } = props;
  const project = await getProject(params.id);

  return <ProjectForm project={project} />;
};

export default ProjectPage;
