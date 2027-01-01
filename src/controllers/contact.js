import { createMessage } from "../models/contact.js";

const contactPage = (req, res) => {
  const title = "Contact Form";
  res.render("contact", { title });
};

const submitContact = async (req, res, next) => {
  const { f_name, l_name, email, phone, reason } = req.body;
  try {
    await createMessage(f_name, l_name, email, phone, reason);
    res.redirect("/contact-us");
  } catch (error) {
    next(error);
  }
};

export { contactPage, submitContact };
