import axios from "axios";

export const getProjects = async () => {
  try {
    const { data } = await axios.get("http://localhost:3000/api/projects");

    return data;
  } catch (error) {
    console.error(error);
  }
};

export const getProject = async (id: string) => {
  try {
    const { data } = await axios.get(
      `http://localhost:3000/api/projects/${id}`
    );
    return data;
  } catch (error) {
    console.error(error);
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const updateProject = async (id: string, body: any) => {
  try {
    const { data } = await axios.patch(
      `http://localhost:3000/api/projects/${id}`,
      { data: body }
    );

    return data;
  } catch (error) {
    throw new Error(`Something went wrong ${error}`);
  }
};

export const deleteProject = async (id: string) => {
  try {
    const { data } = await axios.delete(
      `http://localhost:3000/api/projects/${id}`
    );
    return data;
  } catch (error) {
    throw new Error(`Something went wrong ${error}`);
  }
};

// Createing task
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createTask = async (req: any) => {
  const { data } = await axios.post(`http://localhost:3000/api/tasks`, {
    ...req,
  });
  return data;
};

export const deleteTask = async (id: string) => {
  try {
    const { data } = await axios.delete(
      `http://localhost:3000/api/tasks/${id}`
    );
    return data;
  } catch (error) {
    throw new Error(`Something went wrong with deleting task ${error}`);
  }
};

// Createing Team Members
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createTeam = async (req: any) => {
  const { data } = await axios.post(`http://localhost:3000/api/teams`, {
    ...req,
  });
  console.log(data);
  return data;
};

export const getTeam = async (id: string) => {
  try {
    const { data } = await axios.get(`http://localhost:3000/api/teams/${id}`);
    return data;
  } catch (error) {
    throw new Error(`somthing went wrong with geting data for edit ${error}`);
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const editTeam = async (id: string, body: any) => {
  try {
    const { data } = await axios.patch(
      `http://localhost:3000/api/teams/${id}`,
      {
        ...body,
      }
    );
    return data;
  } catch (error) {
    throw new Error(`somthing went wrong ${error}`);
  }
};

export const deleteTeam = async (id: string) => {
  try {
    const { data } = await axios.delete(
      `http://localhost:3000/api/teams/${id}`
    );
    return data;
  } catch (error) {
    throw new Error(`something went wrong with deleting team ${error}`);
  }
};
