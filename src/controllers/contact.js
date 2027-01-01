import { createMessage } from "../models/contact.js";

const contactPage = (req, res) => {
  const title = "Contact Form";
  const sent = req.query.sent === "true";
  res.render("contact", { title, error: null, sent });
};

const submitContact = async (req, res, next) => {
  const f_name = req.body.f_name?.trim() || "";
  const l_name = req.body.l_name?.trim() || "";
  const email = req.body.email?.trim() || "";
  const phone = req.body.phone?.trim() || "";
  const reason = req.body.reason?.trim() || "";

  if (!f_name || !l_name || !email || !phone || !reason) {
    return res.render("contact", {
      title: "Contact Form",
      error: "Please fill every section",
      sent: false,
    });
  }
  try {
    await createMessage(f_name, l_name, email, phone, reason);
    res.redirect("/contact-us?sent=true");
  } catch (error) {
    next(error);
  }
};

export { contactPage, submitContact };
