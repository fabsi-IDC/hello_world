// The typed client of the backend API, generated from the domain model "Class_Diagram".
// The backend generated with every HTTP method (as the web app generator does) serves exactly these
// routes; its api_contract.json and API.md describe them. Regenerating rewrites this file: put your
// own calls elsewhere.
//
// Every function returns the plain value: a record, an array of records, a count. The
// backend's wrappers (`{"task": ..., "tag_ids": [...]}`, `{"tags_count": ..., "tags": [...]}`,
// `{"params": {...}}`) never reach the caller. Every failure is thrown as one ApiError.
// Requests go through axios, so the app's axios defaults and interceptors apply to them.
//
// The names this file fixes start with "api"/"Api"/"API" and never end in "Api"; the objects
// generated per class end in "Api" (`taskApi`), so no class name can collide with them.
import axios from "axios";
import type * as T from "./types";

/** The backend's address (VITE_API_URL, without a trailing slash): the one place it is defined. */
export const API_BASE_URL: string = String(import.meta.env.VITE_API_URL || "http://localhost:8000").replace(/\/+$/, "");

/** GET /<class>/paginated/. */
export interface ApiPage<Item> {
  total: number;
  skip: number;
  limit: number;
  data: Item[];
}

/** POST /<class>/bulk/. */
export interface ApiBulkCreateResult<Id> {
  created_count: number;
  created_ids: Id[];
  message: string;
}

/** DELETE /<class>/bulk/. */
export interface ApiBulkDeleteResult<Id> {
  deleted_count: number;
  not_found: Id[];
  message: string;
}

/** What a method route returns: its result and anything it printed. */
export interface ApiMethodResult<Result> {
  result: Result;
  output: string | null;
}

/**
 * A failed request. `status` is the HTTP status (0 when the backend was not reached),
 * `message` what to show the user, `fields` the message per invalid body field (422),
 * `body` the response body as the backend sent it.
 */
export class ApiError extends Error {
  status: number;
  fields: Record<string, string>;
  body: unknown;

  constructor(status: number, message: string, fields: Record<string, string> = {}, body: unknown = null) {
    super(message);
    Object.setPrototypeOf(this, ApiError.prototype);
    this.name = "ApiError";
    this.status = status;
    this.fields = fields;
    this.body = body;
  }
}

const apiDescribe = (value: unknown): string => (typeof value === "string" ? value : JSON.stringify(value));

/** Every error body the backend sends: {error, message, detail}, FastAPI's 422 {detail: [...]}, plain text. */
const apiErrorFromResponse = (status: number, body: unknown): ApiError => {
  const data = (body && typeof body === "object" ? body : {}) as Record<string, any>;
  const detail = data.detail;
  if (Array.isArray(detail)) {
    const fields: Record<string, string> = {};
    const parts = detail.map((item: any) => {
      const field = Array.isArray(item?.loc) && item.loc.length ? String(item.loc[item.loc.length - 1]) : "field";
      fields[field] = String(item?.msg ?? "invalid");
      return `${field}: ${fields[field]}`;
    });
    return new ApiError(status, parts.join("; "), fields, body);
  }
  if (detail !== undefined && detail !== null && detail !== "") {
    const message = typeof detail === "object" && typeof detail.message === "string" ? detail.message : apiDescribe(detail);
    return new ApiError(status, message, {}, body);
  }
  if (typeof data.message === "string" && data.message) return new ApiError(status, data.message, {}, body);
  if (typeof body === "string" && body) return new ApiError(status, body, {}, body);
  return new ApiError(status, `Request failed with status ${status}`, {}, body);
};

/** A path joined to API_BASE_URL (an http(s) URL is kept as it is), with its query parameters. */
export const apiUrl = (path: string, query?: object): string => {
  const joined = /^https?:\/\//i.test(path) ? path : API_BASE_URL + (path.startsWith("/") ? path : `/${path}`);
  const params = Object.entries(query || {})
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
  if (!params.length) return joined;
  return joined + (joined.includes("?") ? "&" : "?") + params.join("&");
};

/** One request to the backend: the response body, or an ApiError. */
export async function apiRequest<R>(method: string, path: string, options: { query?: object; body?: unknown } = {}): Promise<R> {
  try {
    const response = await axios.request<R>({ method, url: apiUrl(path, options.query), data: options.body });
    return response.data;
  } catch (err) {
    if (!axios.isAxiosError(err)) throw err;
    if (err.response) throw apiErrorFromResponse(err.response.status, err.response.data);
    throw new ApiError(0, "Network error. Please try again.", {}, err);
  }
}

const apiSegment = (value: string | number): string => encodeURIComponent(String(value));

/** The Appointment routes (/appointment/). */
export const appointmentApi = {
  /** GET /appointment/ */
  list: (): Promise<T.Appointment[]> => apiRequest<T.Appointment[]>("GET", "/appointment/"),
  /** GET /appointment/count/ */
  count: async (): Promise<number> => (await apiRequest<{ count: number }>("GET", "/appointment/count/")).count,
  /** GET /appointment/paginated/: `limit` records from `skip` on (defaults 0 and 100). */
  page: (query: { skip?: number; limit?: number } = {}): Promise<ApiPage<T.Appointment>> =>
    apiRequest<ApiPage<T.Appointment>>("GET", "/appointment/paginated/", { query: { skip: query.skip, limit: query.limit } }),
  /** GET /appointment/search/ */
  search: (filters: T.AppointmentSearch): Promise<T.Appointment[]> =>
    apiRequest<T.Appointment[]>("GET", "/appointment/search/", { query: filters }),
  /** GET /appointment/{appointment_id}/ */
  get: async (appointment_id: number): Promise<T.Appointment> =>
    (await apiRequest<{ appointment: T.Appointment }>("GET", `/appointment/${apiSegment(appointment_id)}/`)).appointment,
  /** POST /appointment/ */
  create: async (body: T.AppointmentCreate): Promise<T.Appointment> =>
    apiRequest<T.Appointment>("POST", `/appointment/`, { body }),
  /** POST /appointment/bulk/ */
  bulkCreate: (items: T.AppointmentCreate[]): Promise<ApiBulkCreateResult<number>> =>
    apiRequest<ApiBulkCreateResult<number>>("POST", "/appointment/bulk/", { body: items }),
  /** PUT /appointment/{appointment_id}/: replaces every attribute and each to-one relation whose key the record holds,
      keeps any other relation left out. */
  update: async (appointment_id: number, body: T.AppointmentCreate): Promise<T.Appointment> =>
    apiRequest<T.Appointment>("PUT", `/appointment/${apiSegment(appointment_id)}/`, { body }),
  /** DELETE /appointment/{appointment_id}/: returns the deleted record. */
  delete: (appointment_id: number): Promise<T.Appointment> =>
    apiRequest<T.Appointment>("DELETE", `/appointment/${apiSegment(appointment_id)}/`),
  /** DELETE /appointment/bulk/ */
  bulkDelete: (ids: number[]): Promise<ApiBulkDeleteResult<number>> =>
    apiRequest<ApiBulkDeleteResult<number>>("DELETE", "/appointment/bulk/", { body: ids }),
};

/** The Comment routes (/comment/). */
export const commentApi = {
  /** GET /comment/ */
  list: (): Promise<T.Comment[]> => apiRequest<T.Comment[]>("GET", "/comment/"),
  /** GET /comment/count/ */
  count: async (): Promise<number> => (await apiRequest<{ count: number }>("GET", "/comment/count/")).count,
  /** GET /comment/paginated/: `limit` records from `skip` on (defaults 0 and 100). */
  page: (query: { skip?: number; limit?: number } = {}): Promise<ApiPage<T.Comment>> =>
    apiRequest<ApiPage<T.Comment>>("GET", "/comment/paginated/", { query: { skip: query.skip, limit: query.limit } }),
  /** GET /comment/search/ */
  search: (filters: T.CommentSearch): Promise<T.Comment[]> =>
    apiRequest<T.Comment[]>("GET", "/comment/search/", { query: filters }),
  /** GET /comment/{comment_id}/ */
  get: async (comment_id: number): Promise<T.Comment> =>
    (await apiRequest<{ comment: T.Comment }>("GET", `/comment/${apiSegment(comment_id)}/`)).comment,
  /** POST /comment/ */
  create: async (body: T.CommentCreate): Promise<T.Comment> =>
    apiRequest<T.Comment>("POST", `/comment/`, { body }),
  /** POST /comment/bulk/ */
  bulkCreate: (items: T.CommentCreate[]): Promise<ApiBulkCreateResult<number>> =>
    apiRequest<ApiBulkCreateResult<number>>("POST", "/comment/bulk/", { body: items }),
  /** PUT /comment/{comment_id}/: replaces every attribute and each to-one relation whose key the record holds,
      keeps any other relation left out. */
  update: async (comment_id: number, body: T.CommentCreate): Promise<T.Comment> =>
    apiRequest<T.Comment>("PUT", `/comment/${apiSegment(comment_id)}/`, { body }),
  /** DELETE /comment/{comment_id}/: returns the deleted record. */
  delete: (comment_id: number): Promise<T.Comment> =>
    apiRequest<T.Comment>("DELETE", `/comment/${apiSegment(comment_id)}/`),
  /** DELETE /comment/bulk/ */
  bulkDelete: (ids: number[]): Promise<ApiBulkDeleteResult<number>> =>
    apiRequest<ApiBulkDeleteResult<number>>("DELETE", "/comment/bulk/", { body: ids }),
};

/** The ConnectionTimoutSetting routes (/connectiontimoutsetting/). */
export const connectionTimoutSettingApi = {
  /** GET /connectiontimoutsetting/ */
  list: (): Promise<T.ConnectionTimoutSetting[]> => apiRequest<T.ConnectionTimoutSetting[]>("GET", "/connectiontimoutsetting/"),
  /** GET /connectiontimoutsetting/count/ */
  count: async (): Promise<number> => (await apiRequest<{ count: number }>("GET", "/connectiontimoutsetting/count/")).count,
  /** GET /connectiontimoutsetting/paginated/: `limit` records from `skip` on (defaults 0 and 100). */
  page: (query: { skip?: number; limit?: number } = {}): Promise<ApiPage<T.ConnectionTimoutSetting>> =>
    apiRequest<ApiPage<T.ConnectionTimoutSetting>>("GET", "/connectiontimoutsetting/paginated/", { query: { skip: query.skip, limit: query.limit } }),
  /** GET /connectiontimoutsetting/search/ */
  search: (filters: T.ConnectionTimoutSettingSearch): Promise<T.ConnectionTimoutSetting[]> =>
    apiRequest<T.ConnectionTimoutSetting[]>("GET", "/connectiontimoutsetting/search/", { query: filters }),
  /** GET /connectiontimoutsetting/{connectiontimoutsetting_id}/ */
  get: async (connectiontimoutsetting_id: number): Promise<T.ConnectionTimoutSetting> =>
    (await apiRequest<{ connectiontimoutsetting: T.ConnectionTimoutSetting }>("GET", `/connectiontimoutsetting/${apiSegment(connectiontimoutsetting_id)}/`)).connectiontimoutsetting,
  /** POST /connectiontimoutsetting/ */
  create: async (body: T.ConnectionTimoutSettingCreate): Promise<T.ConnectionTimoutSetting> =>
    apiRequest<T.ConnectionTimoutSetting>("POST", `/connectiontimoutsetting/`, { body }),
  /** POST /connectiontimoutsetting/bulk/ */
  bulkCreate: (items: T.ConnectionTimoutSettingCreate[]): Promise<ApiBulkCreateResult<number>> =>
    apiRequest<ApiBulkCreateResult<number>>("POST", "/connectiontimoutsetting/bulk/", { body: items }),
  /** PUT /connectiontimoutsetting/{connectiontimoutsetting_id}/: replaces every attribute and each to-one relation whose key the record holds,
      keeps any other relation left out. */
  update: async (connectiontimoutsetting_id: number, body: T.ConnectionTimoutSettingCreate): Promise<T.ConnectionTimoutSetting> =>
    apiRequest<T.ConnectionTimoutSetting>("PUT", `/connectiontimoutsetting/${apiSegment(connectiontimoutsetting_id)}/`, { body }),
  /** DELETE /connectiontimoutsetting/{connectiontimoutsetting_id}/: returns the deleted record. */
  delete: (connectiontimoutsetting_id: number): Promise<T.ConnectionTimoutSetting> =>
    apiRequest<T.ConnectionTimoutSetting>("DELETE", `/connectiontimoutsetting/${apiSegment(connectiontimoutsetting_id)}/`),
  /** DELETE /connectiontimoutsetting/bulk/ */
  bulkDelete: (ids: number[]): Promise<ApiBulkDeleteResult<number>> =>
    apiRequest<ApiBulkDeleteResult<number>>("DELETE", "/connectiontimoutsetting/bulk/", { body: ids }),
};

/** The HelloWorld routes (/helloworld/). */
export const helloWorldApi = {
  /** GET /helloworld/ */
  list: (): Promise<T.HelloWorld[]> => apiRequest<T.HelloWorld[]>("GET", "/helloworld/"),
  /** GET /helloworld/count/ */
  count: async (): Promise<number> => (await apiRequest<{ count: number }>("GET", "/helloworld/count/")).count,
  /** GET /helloworld/paginated/: `limit` records from `skip` on (defaults 0 and 100). */
  page: (query: { skip?: number; limit?: number } = {}): Promise<ApiPage<T.HelloWorld>> =>
    apiRequest<ApiPage<T.HelloWorld>>("GET", "/helloworld/paginated/", { query: { skip: query.skip, limit: query.limit } }),
  /** GET /helloworld/search/ */
  search: (filters: T.HelloWorldSearch): Promise<T.HelloWorld[]> =>
    apiRequest<T.HelloWorld[]>("GET", "/helloworld/search/", { query: filters }),
  /** GET /helloworld/{helloworld_id}/ */
  get: async (helloworld_id: number): Promise<T.HelloWorld> =>
    (await apiRequest<{ helloworld: T.HelloWorld }>("GET", `/helloworld/${apiSegment(helloworld_id)}/`)).helloworld,
  /** POST /helloworld/ */
  create: async (body: T.HelloWorldCreate): Promise<T.HelloWorld> =>
    apiRequest<T.HelloWorld>("POST", `/helloworld/`, { body }),
  /** POST /helloworld/bulk/ */
  bulkCreate: (items: T.HelloWorldCreate[]): Promise<ApiBulkCreateResult<number>> =>
    apiRequest<ApiBulkCreateResult<number>>("POST", "/helloworld/bulk/", { body: items }),
  /** PUT /helloworld/{helloworld_id}/: replaces every attribute and each to-one relation whose key the record holds,
      keeps any other relation left out. */
  update: async (helloworld_id: number, body: T.HelloWorldCreate): Promise<T.HelloWorld> =>
    apiRequest<T.HelloWorld>("PUT", `/helloworld/${apiSegment(helloworld_id)}/`, { body }),
  /** DELETE /helloworld/{helloworld_id}/: returns the deleted record. */
  delete: (helloworld_id: number): Promise<T.HelloWorld> =>
    apiRequest<T.HelloWorld>("DELETE", `/helloworld/${apiSegment(helloworld_id)}/`),
  /** DELETE /helloworld/bulk/ */
  bulkDelete: (ids: number[]): Promise<ApiBulkDeleteResult<number>> =>
    apiRequest<ApiBulkDeleteResult<number>>("DELETE", "/helloworld/bulk/", { body: ids }),
  methods: {
    /** POST /helloworld/{helloworld_id}/methods/showCurrentTime/ (answers 501 until it is implemented) */
    showCurrentTime: (helloworld_id: number): Promise<ApiMethodResult<string | null>> =>
      apiRequest<ApiMethodResult<string | null>>("POST", `/helloworld/${apiSegment(helloworld_id)}/methods/showCurrentTime/`),
    /** POST /helloworld/{helloworld_id}/methods/showHelloWorld/ (answers 501 until it is implemented) */
    showHelloWorld: (helloworld_id: number): Promise<ApiMethodResult<string | null>> =>
      apiRequest<ApiMethodResult<string | null>>("POST", `/helloworld/${apiSegment(helloworld_id)}/methods/showHelloWorld/`),
  },
};

/** The Inventation routes (/inventation/). */
export const inventationApi = {
  /** GET /inventation/ */
  list: (): Promise<T.Inventation[]> => apiRequest<T.Inventation[]>("GET", "/inventation/"),
  /** GET /inventation/count/ */
  count: async (): Promise<number> => (await apiRequest<{ count: number }>("GET", "/inventation/count/")).count,
  /** GET /inventation/paginated/: `limit` records from `skip` on (defaults 0 and 100). */
  page: (query: { skip?: number; limit?: number } = {}): Promise<ApiPage<T.Inventation>> =>
    apiRequest<ApiPage<T.Inventation>>("GET", "/inventation/paginated/", { query: { skip: query.skip, limit: query.limit } }),
  /** GET /inventation/search/ */
  search: (filters: T.InventationSearch): Promise<T.Inventation[]> =>
    apiRequest<T.Inventation[]>("GET", "/inventation/search/", { query: filters }),
  /** GET /inventation/{inventation_id}/ */
  get: async (inventation_id: number): Promise<T.Inventation> =>
    (await apiRequest<{ inventation: T.Inventation }>("GET", `/inventation/${apiSegment(inventation_id)}/`)).inventation,
  /** POST /inventation/ */
  create: async (body: T.InventationCreate): Promise<T.Inventation> =>
    apiRequest<T.Inventation>("POST", `/inventation/`, { body }),
  /** POST /inventation/bulk/ */
  bulkCreate: (items: T.InventationCreate[]): Promise<ApiBulkCreateResult<number>> =>
    apiRequest<ApiBulkCreateResult<number>>("POST", "/inventation/bulk/", { body: items }),
  /** PUT /inventation/{inventation_id}/: replaces every attribute and each to-one relation whose key the record holds,
      keeps any other relation left out. */
  update: async (inventation_id: number, body: T.InventationCreate): Promise<T.Inventation> =>
    apiRequest<T.Inventation>("PUT", `/inventation/${apiSegment(inventation_id)}/`, { body }),
  /** DELETE /inventation/{inventation_id}/: returns the deleted record. */
  delete: (inventation_id: number): Promise<T.Inventation> =>
    apiRequest<T.Inventation>("DELETE", `/inventation/${apiSegment(inventation_id)}/`),
  /** DELETE /inventation/bulk/ */
  bulkDelete: (ids: number[]): Promise<ApiBulkDeleteResult<number>> =>
    apiRequest<ApiBulkDeleteResult<number>>("DELETE", "/inventation/bulk/", { body: ids }),
};

/** The Project routes (/project/). */
export const projectApi = {
  /** GET /project/ */
  list: (): Promise<T.Project[]> => apiRequest<T.Project[]>("GET", "/project/"),
  /** GET /project/count/ */
  count: async (): Promise<number> => (await apiRequest<{ count: number }>("GET", "/project/count/")).count,
  /** GET /project/paginated/: `limit` records from `skip` on (defaults 0 and 100). */
  page: (query: { skip?: number; limit?: number } = {}): Promise<ApiPage<T.Project>> =>
    apiRequest<ApiPage<T.Project>>("GET", "/project/paginated/", { query: { skip: query.skip, limit: query.limit } }),
  /** GET /project/search/ */
  search: (filters: T.ProjectSearch): Promise<T.Project[]> =>
    apiRequest<T.Project[]>("GET", "/project/search/", { query: filters }),
  /** GET /project/{project_id}/ */
  get: async (project_id: number): Promise<T.Project> =>
    (await apiRequest<{ project: T.Project }>("GET", `/project/${apiSegment(project_id)}/`)).project,
  /** POST /project/ */
  create: async (body: T.ProjectCreate): Promise<T.Project> =>
    apiRequest<T.Project>("POST", `/project/`, { body }),
  /** POST /project/bulk/ */
  bulkCreate: (items: T.ProjectCreate[]): Promise<ApiBulkCreateResult<number>> =>
    apiRequest<ApiBulkCreateResult<number>>("POST", "/project/bulk/", { body: items }),
  /** PUT /project/{project_id}/: replaces every attribute and each to-one relation whose key the record holds,
      keeps any other relation left out. */
  update: async (project_id: number, body: T.ProjectCreate): Promise<T.Project> =>
    apiRequest<T.Project>("PUT", `/project/${apiSegment(project_id)}/`, { body }),
  /** DELETE /project/{project_id}/: returns the deleted record. */
  delete: (project_id: number): Promise<T.Project> =>
    apiRequest<T.Project>("DELETE", `/project/${apiSegment(project_id)}/`),
  /** DELETE /project/bulk/ */
  bulkDelete: (ids: number[]): Promise<ApiBulkDeleteResult<number>> =>
    apiRequest<ApiBulkDeleteResult<number>>("DELETE", "/project/bulk/", { body: ids }),
};

/** The ProjectMember routes (/projectmember/). */
export const projectMemberApi = {
  /** GET /projectmember/ */
  list: (): Promise<T.ProjectMember[]> => apiRequest<T.ProjectMember[]>("GET", "/projectmember/"),
  /** GET /projectmember/?detailed=true: each record with its related records. */
  listDetailed: (): Promise<T.ProjectMemberDetailed[]> =>
    apiRequest<T.ProjectMemberDetailed[]>("GET", "/projectmember/", { query: { detailed: true } }),
  /** GET /projectmember/count/ */
  count: async (): Promise<number> => (await apiRequest<{ count: number }>("GET", "/projectmember/count/")).count,
  /** GET /projectmember/paginated/: `limit` records from `skip` on (defaults 0 and 100). */
  page: (query: { skip?: number; limit?: number } = {}): Promise<ApiPage<T.ProjectMember>> =>
    apiRequest<ApiPage<T.ProjectMember>>("GET", "/projectmember/paginated/", { query: { skip: query.skip, limit: query.limit } }),
  /** GET /projectmember/search/ */
  search: (filters: T.ProjectMemberSearch): Promise<T.ProjectMember[]> =>
    apiRequest<T.ProjectMember[]>("GET", "/projectmember/search/", { query: filters }),
  /** GET /projectmember/{projectmember_id}/ */
  get: async (projectmember_id: number): Promise<T.ProjectMember> =>
    (await apiRequest<{ projectmember: T.ProjectMember }>("GET", `/projectmember/${apiSegment(projectmember_id)}/`)).projectmember,
  /** POST /projectmember/ */
  create: async (body: T.ProjectMemberCreate): Promise<T.ProjectMember> =>
    apiRequest<T.ProjectMember>("POST", `/projectmember/`, { body }),
  /** POST /projectmember/bulk/ */
  bulkCreate: (items: T.ProjectMemberCreate[]): Promise<ApiBulkCreateResult<number>> =>
    apiRequest<ApiBulkCreateResult<number>>("POST", "/projectmember/bulk/", { body: items }),
  /** PUT /projectmember/{projectmember_id}/: replaces every attribute and each to-one relation whose key the record holds,
      keeps any other relation left out. */
  update: async (projectmember_id: number, body: T.ProjectMemberCreate): Promise<T.ProjectMember> =>
    apiRequest<T.ProjectMember>("PUT", `/projectmember/${apiSegment(projectmember_id)}/`, { body }),
  /** DELETE /projectmember/{projectmember_id}/: returns the deleted record. */
  delete: (projectmember_id: number): Promise<T.ProjectMember> =>
    apiRequest<T.ProjectMember>("DELETE", `/projectmember/${apiSegment(projectmember_id)}/`),
  /** DELETE /projectmember/bulk/ */
  bulkDelete: (ids: number[]): Promise<ApiBulkDeleteResult<number>> =>
    apiRequest<ApiBulkDeleteResult<number>>("DELETE", "/projectmember/bulk/", { body: ids }),
};

/** The TimeService routes (/timeservice/). */
export const timeServiceApi = {
  /** GET /timeservice/ */
  list: (): Promise<T.TimeService[]> => apiRequest<T.TimeService[]>("GET", "/timeservice/"),
  /** GET /timeservice/count/ */
  count: async (): Promise<number> => (await apiRequest<{ count: number }>("GET", "/timeservice/count/")).count,
  /** GET /timeservice/paginated/: `limit` records from `skip` on (defaults 0 and 100). */
  page: (query: { skip?: number; limit?: number } = {}): Promise<ApiPage<T.TimeService>> =>
    apiRequest<ApiPage<T.TimeService>>("GET", "/timeservice/paginated/", { query: { skip: query.skip, limit: query.limit } }),
  /** GET /timeservice/{timeservice_id}/ */
  get: async (timeservice_id: number): Promise<T.TimeService> =>
    (await apiRequest<{ timeservice: T.TimeService }>("GET", `/timeservice/${apiSegment(timeservice_id)}/`)).timeservice,
  /** POST /timeservice/ */
  create: async (body: T.TimeServiceCreate): Promise<T.TimeService> =>
    apiRequest<T.TimeService>("POST", `/timeservice/`, { body }),
  /** POST /timeservice/bulk/ */
  bulkCreate: (items: T.TimeServiceCreate[]): Promise<ApiBulkCreateResult<number>> =>
    apiRequest<ApiBulkCreateResult<number>>("POST", "/timeservice/bulk/", { body: items }),
  /** PUT /timeservice/{timeservice_id}/: replaces every attribute and each to-one relation whose key the record holds,
      keeps any other relation left out. */
  update: async (timeservice_id: number, body: T.TimeServiceCreate): Promise<T.TimeService> =>
    apiRequest<T.TimeService>("PUT", `/timeservice/${apiSegment(timeservice_id)}/`, { body }),
  /** DELETE /timeservice/{timeservice_id}/: returns the deleted record. */
  delete: (timeservice_id: number): Promise<T.TimeService> =>
    apiRequest<T.TimeService>("DELETE", `/timeservice/${apiSegment(timeservice_id)}/`),
  /** DELETE /timeservice/bulk/ */
  bulkDelete: (ids: number[]): Promise<ApiBulkDeleteResult<number>> =>
    apiRequest<ApiBulkDeleteResult<number>>("DELETE", "/timeservice/bulk/", { body: ids }),
  methods: {
    /** POST /timeservice/{timeservice_id}/methods/getCurrentTime/ (answers 501 until it is implemented) */
    getCurrentTime: (timeservice_id: number): Promise<ApiMethodResult<string | null>> =>
      apiRequest<ApiMethodResult<string | null>>("POST", `/timeservice/${apiSegment(timeservice_id)}/methods/getCurrentTime/`),
  },
};

/** The User routes (/user/). */
export const userApi = {
  /** GET /user/ */
  list: (): Promise<T.User[]> => apiRequest<T.User[]>("GET", "/user/"),
  /** GET /user/?detailed=true: each record with its related records. */
  listDetailed: (): Promise<T.UserDetailed[]> =>
    apiRequest<T.UserDetailed[]>("GET", "/user/", { query: { detailed: true } }),
  /** GET /user/count/ */
  count: async (): Promise<number> => (await apiRequest<{ count: number }>("GET", "/user/count/")).count,
  /** GET /user/paginated/: `limit` records from `skip` on (defaults 0 and 100). */
  page: (query: { skip?: number; limit?: number } = {}): Promise<ApiPage<T.User>> =>
    apiRequest<ApiPage<T.User>>("GET", "/user/paginated/", { query: { skip: query.skip, limit: query.limit } }),
  /** GET /user/search/ */
  search: (filters: T.UserSearch): Promise<T.User[]> =>
    apiRequest<T.User[]>("GET", "/user/search/", { query: filters }),
  /** GET /user/{user_id}/ */
  get: async (user_id: number): Promise<T.User> =>
    (await apiRequest<{ user: T.User }>("GET", `/user/${apiSegment(user_id)}/`)).user,
  /** POST /user/ */
  create: async (body: T.UserCreate): Promise<T.User> =>
    (await apiRequest<{ user: T.User }>("POST", `/user/`, { body })).user,
  /** POST /user/bulk/ */
  bulkCreate: (items: T.UserCreate[]): Promise<ApiBulkCreateResult<number>> =>
    apiRequest<ApiBulkCreateResult<number>>("POST", "/user/bulk/", { body: items }),
  /** PUT /user/{user_id}/: replaces every attribute and each to-one relation whose key the record holds,
      keeps any other relation left out. */
  update: async (user_id: number, body: T.UserCreate): Promise<T.User> =>
    (await apiRequest<{ user: T.User }>("PUT", `/user/${apiSegment(user_id)}/`, { body })).user,
  /** DELETE /user/{user_id}/: returns the deleted record. */
  delete: (user_id: number): Promise<T.User> =>
    apiRequest<T.User>("DELETE", `/user/${apiSegment(user_id)}/`),
  /** DELETE /user/bulk/ */
  bulkDelete: (ids: number[]): Promise<ApiBulkDeleteResult<number>> =>
    apiRequest<ApiBulkDeleteResult<number>>("DELETE", "/user/bulk/", { body: ids }),
  relations: {
    projectmember: {
      /** GET /user/{user_id}/projectmember/: the related ProjectMember records. */
      list: async (user_id: number): Promise<T.ProjectMember[]> =>
        (await apiRequest<{ projectmember: T.ProjectMember[] }>("GET", `/user/${apiSegment(user_id)}/projectmember/`)).projectmember,
    },
  },
  methods: {
    /** POST /user/{user_id}/methods/createProject/ (answers 501 until it is implemented) */
    createProject: (user_id: number): Promise<ApiMethodResult<string | null>> =>
      apiRequest<ApiMethodResult<string | null>>("POST", `/user/${apiSegment(user_id)}/methods/createProject/`),
    /** POST /user/{user_id}/methods/editProject/ (answers 501 until it is implemented) */
    editProject: (user_id: number, args: { project?: number } = {}): Promise<ApiMethodResult<string | null>> =>
      apiRequest<ApiMethodResult<string | null>>("POST", `/user/${apiSegment(user_id)}/methods/editProject/`, { body: { params: args } }),
  },
};

/** The veryImportantClass routes (/veryimportantclass/). */
export const veryImportantClassApi = {
  /** GET /veryimportantclass/ */
  list: (): Promise<T.veryImportantClass[]> => apiRequest<T.veryImportantClass[]>("GET", "/veryimportantclass/"),
  /** GET /veryimportantclass/count/ */
  count: async (): Promise<number> => (await apiRequest<{ count: number }>("GET", "/veryimportantclass/count/")).count,
  /** GET /veryimportantclass/paginated/: `limit` records from `skip` on (defaults 0 and 100). */
  page: (query: { skip?: number; limit?: number } = {}): Promise<ApiPage<T.veryImportantClass>> =>
    apiRequest<ApiPage<T.veryImportantClass>>("GET", "/veryimportantclass/paginated/", { query: { skip: query.skip, limit: query.limit } }),
  /** GET /veryimportantclass/search/ */
  search: (filters: T.veryImportantClassSearch): Promise<T.veryImportantClass[]> =>
    apiRequest<T.veryImportantClass[]>("GET", "/veryimportantclass/search/", { query: filters }),
  /** GET /veryimportantclass/{veryimportantclass_id}/ */
  get: async (veryimportantclass_id: number): Promise<T.veryImportantClass> =>
    (await apiRequest<{ veryimportantclass: T.veryImportantClass }>("GET", `/veryimportantclass/${apiSegment(veryimportantclass_id)}/`)).veryimportantclass,
  /** POST /veryimportantclass/ */
  create: async (body: T.veryImportantClassCreate): Promise<T.veryImportantClass> =>
    apiRequest<T.veryImportantClass>("POST", `/veryimportantclass/`, { body }),
  /** POST /veryimportantclass/bulk/ */
  bulkCreate: (items: T.veryImportantClassCreate[]): Promise<ApiBulkCreateResult<number>> =>
    apiRequest<ApiBulkCreateResult<number>>("POST", "/veryimportantclass/bulk/", { body: items }),
  /** PUT /veryimportantclass/{veryimportantclass_id}/: replaces every attribute and each to-one relation whose key the record holds,
      keeps any other relation left out. */
  update: async (veryimportantclass_id: number, body: T.veryImportantClassCreate): Promise<T.veryImportantClass> =>
    apiRequest<T.veryImportantClass>("PUT", `/veryimportantclass/${apiSegment(veryimportantclass_id)}/`, { body }),
  /** DELETE /veryimportantclass/{veryimportantclass_id}/: returns the deleted record. */
  delete: (veryimportantclass_id: number): Promise<T.veryImportantClass> =>
    apiRequest<T.veryImportantClass>("DELETE", `/veryimportantclass/${apiSegment(veryimportantclass_id)}/`),
  /** DELETE /veryimportantclass/bulk/ */
  bulkDelete: (ids: number[]): Promise<ApiBulkDeleteResult<number>> =>
    apiRequest<ApiBulkDeleteResult<number>>("DELETE", "/veryimportantclass/bulk/", { body: ids }),
};

/** The routes every generated backend has. */
export const apiSystem = {
  /** GET / */
  root: (): Promise<{ name: string; version: string; status: string }> => apiRequest("GET", "/"),
  /** GET /health */
  health: (): Promise<{ status: string; timestamp: string; database: string }> => apiRequest("GET", "/health"),
  /** GET /statistics: `<class>_count` per class and `total_entities`. */
  statistics: (): Promise<Record<string, number>> => apiRequest("GET", "/statistics"),
};