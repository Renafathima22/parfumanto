import api from "./api";

// Never keep passwords in application state
const safe = (user) => {
  if (!user) return null;
  const { password, ...rest } = user;
  return { ...rest, role: rest.role || "user" };
};

export const registerUser = async ({ username, email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const { data } = await api.get("/users", { params: { email: normalizedEmail } });
  if (data.length > 0) {
    throw new Error("An account with this email already exists.");
  }

  const { data: user } = await api.post("/users", {
    username: username.trim(),
    email: normalizedEmail,
    password,
    phone: "",
    address: "",
    role: "user",
    blocked: false,
  });

  return safe(user);
};

export const loginUser = async ({ identifier, password }) => {
  const normalizedIdentifier = identifier.trim();
  const isEmail = normalizedIdentifier.includes("@");
  const lookup = isEmail
    ? { email: normalizedIdentifier.toLowerCase() }
    : { id: normalizedIdentifier };
  const { data: admins } = await api.get("/admins", { params: lookup });
  const admin = admins[0];

  if (admin) {
    if (admin.password !== password || admin.role !== "admin") {
      throw new Error("Invalid email, Admin ID, or password.");
    }
    return safe(admin);
  }

  if (!isEmail) {
    throw new Error("Invalid email, Admin ID, or password.");
  }

  const { data: users } = await api.get("/users", { params: lookup });
  const user = users[0];

  if (!user || user.password !== password || user.blocked) {
    throw new Error(user?.blocked ? "This account has been blocked. Please contact support." : "Invalid email or password.");
  }

  return safe(user);
};

export const getUsers = () =>
  api.get("/users").then((r) => r.data.map(safe));

export const getUser = (id) =>
  api.get(`/users/${id}`).then((r) => safe(r.data));

export const updateUser = ({ id, ...data }) =>
  api.patch(`/users/${id}`, data).then((r) => safe(r.data));
