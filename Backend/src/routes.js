const express = require("express");
const {craeteUser , getUser , edits} = require('./controllers/user');


const route = express.Router();

route.post("/admin/craeteuser" , craeteUser );
route.get("/admin/craeteuser" , getUser);
route.patch("/admin/:id", edits)


module.exports = route