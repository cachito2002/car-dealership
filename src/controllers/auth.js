import bcrypt from "bcrypt";
import { getUserByEmail, createUser } from "../models/users.js";

const registerPage = (req, res) => {
  res.render("register", { title: "Register", error: null });
};

const registerUser = async (req, res, next) => {
  const { name, email, password } = req.body;

  try {
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return res.render("register", {
        title: "Register",
        error: "That email is already registered",
      });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    await createUser(name, email, passwordHash);

    res.redirect("/login");
  } catch (error) {
    next(error);
  }
};

function loginPage(req, res) {
  res.render("login", { title: "Log In", error: null });
}

async function loginUser(req, res, next) {
  const { email, password } = req.body;
  try {
    const user = await getUserByEmail(email);
    if (!user) {
      return res.render("login", {
        title: "Log In",
        error: "Invalid email or password.",
      });
    }
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      return res.render("login", {
        title: "Log In",
        error: "Invalid email or password.",
      });
    }
    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    res.redirect("/");
  } catch (error) {
    next(error);
  }
}
function logoutUser(req, res) {
  req.session.destroy(() => {
    res.redirect("/");
  });
}

export { registerPage, registerUser, loginPage, loginUser, logoutUser };
