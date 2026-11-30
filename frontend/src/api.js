import axios from "axios";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

/* ---------- Real API ---------- */
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      if (!location.pathname.startsWith("/login")) location.href = "/login";
    }
    return Promise.reject(err);
  }
);

/* ---------- Mock API (no backend needed) ---------- */
const delay = (data) => new Promise((r) => setTimeout(() => r({ data }), 300));
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const uid = () => Math.random().toString(36).slice(2);

const updateDoc = (id, changes) =>
  write("mock_docs", read("mock_docs", []).map((d) => (d._id === id ? { ...d, ...changes } : d)));

const mock = {
  login: (d) =>
    delay({
      token: "mock-token",
      user: { _id: "u1", name: d.email.split("@")[0], email: d.email },
    }),

  register: (d) =>
    delay({
      token: "mock-token",
      user: { _id: "u1", name: d.name, email: d.email, phone: d.phone },
    }),

  getDocuments: () => delay(read("mock_docs", [])),

  uploadDocument: (fd) => {
    const file = fd.get("file");
    const doc = {
      _id: uid(),
      documentType: fd.get("documentType"),
      fileName: file.name,
      fileUrl: URL.createObjectURL(file), // stops working after a page refresh
      extractedData: {},
      validationStatus: "Pending",
      aiFeedback: "",
      createdAt: new Date().toISOString(),
    };
    write("mock_docs", [doc, ...read("mock_docs", [])]);

    // Simulate AI processing finishing after 4 seconds
    setTimeout(() => {
      updateDoc(doc._id, {
        validationStatus: "Valid",
        aiFeedback: "Document is clear and readable.",
        extractedData: { name: "Sample User", documentNumber: "XXXX-1234", dateOfBirth: "1998-04-12" },
      });
    }, 4000);

    return delay(doc);
  },

  getApplications: () => delay(read("mock_apps", [])),

  getApplication: (id) => {
    const app = read("mock_apps", []).find((a) => a._id === id);
    const docs = read("mock_docs", []);
    return delay({ ...app, documents: app.documents.map((docId) => docs.find((d) => d._id === docId)).filter(Boolean) });
  },

  createApplication: (documents) => {
    const app = {
      _id: uid(),
      documents,
      status: "Submitted",
      remarks: "",
      createdAt: new Date().toISOString(),
    };
    write("mock_apps", [app, ...read("mock_apps", [])]);

    // Simulate a reviewer asking for changes after 8 seconds
    setTimeout(() => {
      write(
        "mock_apps",
        read("mock_apps", []).map((a) =>
          a._id === app._id
            ? { ...a, status: "Action Required", remarks: "Please re-upload a clearer proof of address." }
            : a
        )
      );
    }, 8000);

    return delay(app);
  },
};

/* ---------- Exports used by the pages ---------- */
export const login = (data) => (USE_MOCK ? mock.login(data) : api.post("/auth/login", data));
export const register = (data) => (USE_MOCK ? mock.register(data) : api.post("/auth/register", data));

export const getDocuments = () => (USE_MOCK ? mock.getDocuments() : api.get("/documents"));
export const uploadDocument = (formData) =>
  USE_MOCK ? mock.uploadDocument(formData) : api.post("/documents", formData);

export const getApplications = () => (USE_MOCK ? mock.getApplications() : api.get("/applications"));
export const getApplication = (id) => (USE_MOCK ? mock.getApplication(id) : api.get(`/applications/${id}`));
export const createApplication = (documents) =>
  USE_MOCK ? mock.createApplication(documents) : api.post("/applications", { documents });

export const errorMessage = (err) =>
  err.response?.data?.message || err.message || "Something went wrong";