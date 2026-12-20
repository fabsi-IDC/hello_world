// The records and request bodies of the backend API, generated from the domain model
// "Class_Diagram" with the backend (its api_contract.json and API.md say the same).
// Regenerating rewrites this file: put your own types elsewhere.
//
// A relation is written and read under different keys: a create/update body WRITES the
// association end with ids (`<Class>Create`), a record READ back carries the foreign-key
// column `<end>_id` of the side that holds it (`<Class>`). A name this file derives that is
// already a class or enumeration of the model gets a number (`TaskCreate2`).

export type UserRole = "Member" | "Manager";
export type type = "deadline" | "meeting" | "groupMeeting" | "template";
/** Appointment as every read returns it. */
export interface Appointment {
  description: string | null;
  end: string;
  id: number;
  name: string;
  projectId: string;
  start: string;
  type: type;
}

/** The body that creates or updates Appointment. PUT replaces every attribute and each to-one relation whose
    key the record holds, and keeps any other relation it leaves out. */
export interface AppointmentCreate {
  description?: string | null;
  end: string;
  name: string;
  projectId: string;
  start: string;
  type: type;
}

/** Filters of GET /appointment/search/: text matches a substring, any other value exactly. */
export interface AppointmentSearch {
  description?: string;
  end?: string;
  id?: number;
  name?: string;
  projectId?: string;
  start?: string;
}

/** Comment as every read returns it. */
export interface Comment {
  Attribute: string;
  createdAt: string;
  id: number;
  isPublic: boolean;
  projectId: string;
  text: string;
}

/** The body that creates or updates Comment. PUT replaces every attribute and each to-one relation whose
    key the record holds, and keeps any other relation it leaves out. */
export interface CommentCreate {
  Attribute: string;
  isPublic: boolean;
  projectId: string;
  text: string;
}

/** Filters of GET /comment/search/: text matches a substring, any other value exactly. */
export interface CommentSearch {
  Attribute?: string;
  createdAt?: string;
  id?: number;
  isPublic?: boolean;
  projectId?: string;
  text?: string;
}

/** ConnectionTimoutSetting as every read returns it. */
export interface ConnectionTimoutSetting {
  id: number;
  seconds: number;
}

/** The body that creates or updates ConnectionTimoutSetting. PUT replaces every attribute and each to-one relation whose
    key the record holds, and keeps any other relation it leaves out. */
export interface ConnectionTimoutSettingCreate {
  seconds: number;
}

/** Filters of GET /connectiontimoutsetting/search/: text matches a substring, any other value exactly. */
export interface ConnectionTimoutSettingSearch {
  seconds?: number;
}

/** HelloWorld as every read returns it. */
export interface HelloWorld {
  Name: string;
  id: number;
}

/** The body that creates or updates HelloWorld. PUT replaces every attribute and each to-one relation whose
    key the record holds, and keeps any other relation it leaves out. */
export interface HelloWorldCreate {
  Name: string;
}

/** Filters of GET /helloworld/search/: text matches a substring, any other value exactly. */
export interface HelloWorldSearch {
  Name?: string;
  id?: number;
}

/** Inventation as every read returns it. */
export interface Inventation {
  email: string;
  expiresAt: string;
  id: number;
  projectId: number;
  status: string;
}

/** The body that creates or updates Inventation. PUT replaces every attribute and each to-one relation whose
    key the record holds, and keeps any other relation it leaves out. */
export interface InventationCreate {
  email: string;
  expiresAt: string;
  projectId: number;
  status: string;
}

/** Filters of GET /inventation/search/: text matches a substring, any other value exactly. */
export interface InventationSearch {
  email?: string;
  expiresAt?: string;
  id?: number;
  projectId?: number;
  status?: string;
}

/** Project as every read returns it. */
export interface Project {
  createdAt: string;
  deadline: string;
  description: string;
  id: number;
  project_type: string;
  start_date: string;
  status: string;
  title: string;
  updatedAt: string;
}

/** The body that creates or updates Project. PUT replaces every attribute and each to-one relation whose
    key the record holds, and keeps any other relation it leaves out. */
export interface ProjectCreate {
  deadline: string;
  description: string;
  project_type: string;
  start_date: string;
  status: string;
  title: string;
}

/** Filters of GET /project/search/: text matches a substring, any other value exactly. */
export interface ProjectSearch {
  createdAt?: string;
  deadline?: string;
  description?: string;
  id?: number;
  project_type?: string;
  start_date?: string;
  status?: string;
  title?: string;
  updatedAt?: string;
}

/** ProjectMember as every read returns it. */
export interface ProjectMember {
  email: string;
  id: number;
  username: string;
  user_id: number;
}

/** The body that creates or updates ProjectMember. PUT replaces every attribute and each to-one relation whose
    key the record holds, and keeps any other relation it leaves out. */
export interface ProjectMemberCreate {
  email: string;
  username: string;
  user: number;
}

/** ProjectMember with its related records (GET /projectmember/?detailed=true). */
export interface ProjectMemberDetailed extends ProjectMember {
  user: User | null;
}

/** Filters of GET /projectmember/search/: text matches a substring, any other value exactly. */
export interface ProjectMemberSearch {
  email?: string;
  id?: number;
  username?: string;
}

/** TimeService as every read returns it. */
export interface TimeService {
  id: number;
}

/** The body that creates or updates TimeService. PUT replaces every attribute and each to-one relation whose
    key the record holds, and keeps any other relation it leaves out. */
export interface TimeServiceCreate {
}

/** User as every read returns it. */
export interface User {
  anonymized: boolean;
  degreeProgram: string;
  email: string;
  examinationRegulations: string;
  firstName: string;
  id: number;
  lastName: string;
  studentId: string;
  username: string;
}

/** The body that creates or updates User. PUT replaces every attribute and each to-one relation whose
    key the record holds, and keeps any other relation it leaves out. */
export interface UserCreate {
  anonymized: boolean;
  degreeProgram: string;
  email: string;
  examinationRegulations: string;
  firstName: string;
  lastName: string;
  studentId: string;
  username: string;
  projectmember?: number[] | null;
}

/** User with its related records (GET /user/?detailed=true). */
export interface UserDetailed extends User {
  projectmember: ProjectMember[];
}

/** Filters of GET /user/search/: text matches a substring, any other value exactly. */
export interface UserSearch {
  anonymized?: boolean;
  degreeProgram?: string;
  email?: string;
  examinationRegulations?: string;
  firstName?: string;
  id?: number;
  lastName?: string;
  studentId?: string;
  username?: string;
}

/** veryImportantClass as every read returns it. */
export interface veryImportantClass {
  id: number;
  ThisClassIsForDemonstrationOnly: number;
  UpdateIsBugged: boolean;
}

/** The body that creates or updates veryImportantClass. PUT replaces every attribute and each to-one relation whose
    key the record holds, and keeps any other relation it leaves out. */
export interface veryImportantClassCreate {
  ThisClassIsForDemonstrationOnly: number;
  UpdateIsBugged: boolean;
}

/** Filters of GET /veryimportantclass/search/: text matches a substring, any other value exactly. */
export interface veryImportantClassSearch {
  ThisClassIsForDemonstrationOnly?: number;
  UpdateIsBugged?: boolean;
}
