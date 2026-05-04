import db from "../models/index";
import CRUDService from "../services/CRUDService";

let getHomePage = async (req, res) => {
  try {
    let data = await db.user.findAll();
    console.log("-----------------");
    console.log(data);
    console.log("-----------------");
    return res.render("homepage.ejs", {
      data: JSON.stringify(data),
    });
  } catch (e) {
    console.log(e);
  }
};

let getAboutPage = (req, res) => {
  return res.render("test/about.ejs");
};

let getCRUD = (req, res) => {
  return res.render("crud.ejs");
};

let getFindAllCRUD = async (req, res) => {
  let data = await CRUDService.getAllUser();
  return res.render("users/findAllUser.ejs", { datalist: data });
};

let postCRUD = async (req, res) => {
  let message = await CRUDService.createNewUser(req.body);
  console.log(message);
  return res.send("POST CRUD");
};

let getEditCRUD = async (req, res) => {
  let userId = req.query.id;
  if (userId) {
    let userData = await CRUDService.getUserInfoById(userId);
    return res.render("users/updateUser.ejs", { data: userData });
  } else {
    return res.send("User not found");
  }
};

let putCRUD = async (req, res) => {
  let data = req.body;
  let datal = await CRUDService.updateUser(data);
  return res.render("users/findAllUser.ejs", { datalist: datal });
};

let deleteCRUD = async (req, res) => {
  let id = req.query.id;
  if (id) {
    await CRUDService.deleteUserById(id);
    return res.send("Delete user successfully");
  } else {
    return res.send("User not found");
  }
};

export default {
  getHomePage,
  getAboutPage,
  getCRUD,
  getFindAllCRUD,
  postCRUD,
  getEditCRUD,
  putCRUD,
  deleteCRUD,
};
