export type JobType = "Full-time" | "Contract" | "Part-time" | "Internship";
export type JobDepartment =
  | "Engineering"
  | "Product"
  | "Design"
  | "Data"
  | "Operations"
  | "Sales"
  | "Marketing";

export type Job = {
  id: string;
  title: string;
  department: JobDepartment;
  location: string;
  type: JobType;
  summary: string;
  responsibilities: string[];
  requirements: string[];
};

