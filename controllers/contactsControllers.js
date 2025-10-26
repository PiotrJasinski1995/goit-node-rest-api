import * as contactsService from "../services/contactsServices.js";

export const getAllContacts = async (_req, res, next) => {
  try {
    const contacts = await contactsService.listContacts();
    return res.status(200).json({ status: "success", data: { contacts } });
  } catch (error) {
    console.error(error);
    return next(error);
  }
};

export const getOneContact = async (req, res, next) => {
  const { contactId } = req.params;

  try {
    const contact = await contactsService.getContactById(contactId);

    if (!contact) {
      return res.status(404).json({ status: "failure", message: "Not found" });
    }
    return res.status(200).json({ status: "success", data: { contact } });
  } catch (error) {
    if (error.name === "CastError") {
      return res
        .status(404)
        .json({ status: "failure", message: "Invalid ID format" });
    } else {
      console.error(error);
      return next(error);
    }
  }
};

export const deleteContact = async (req, res, next) => {
  const { contactId } = req.params;

  try {
    const contact = await contactsService.removeContact(contactId);
    if (!contact) {
      return res.status(404).json({ status: "failure", message: "Not found" });
    }
    return res.status(200).json({
      status: "success",
      message: "Contact deleted",
      data: { contact },
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(404).json({
        status: "failure",
        message: "Invalid ID format",
      });
    } else {
      console.error(error);
      next(error);
    }
  }
};

export const createContact = async (req, res, next) => {
  try {
    const contactBody = req.body;
    const contact = await contactsService.addContact(contactBody);
    console.log(contact);
    return res.status(201).json({ status: "success", data: { contact } });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(404).json({
        status: "failure",
        message: "Invalid ID format",
      });
    } else {
      console.error(error);
      next(error);
    }
  }
};

export const updateContact = async (req, res, next) => {
  const { contactId } = req.params;

  try {
    const contact = await contactsService.updateContact(contactId, req.body);

    if (contact) {
      return res.status(200).json({ status: "success", data: { contact } });
    } else {
      return res.status(404).json({ status: "failure", message: "Not found" });
    }
  } catch (error) {
    if (error.name === "CastError") {
      return res
        .status(404)
        .json({ status: "failure", message: "Invalid ID format" });
    } else {
      console.error(error);
      next(error);
    }
  }
};
