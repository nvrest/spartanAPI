import express from "express";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import bcrypt from "bcrypt";
import validator from "./../validators/userValidator.js";
import { fileURLToPath } from "url";
import jwt from 'jsonwebtoken'
// import sql from '../db/connection.js'
// import { pool } from "mssql";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const usersPath = path.join(__dirname, "..", "users.json");
let privatekey = "hq09duj0ajscmaj12983y1nfoajmcas"

const getAllUser = async (req, res) => {
  // const users = fs.readFileSync(usersPath, "utf-8");
  // const parsedUsers = JSON.parse(users);

  // try{
  //   const result = await sql.query`SELECT id, username, email FROM Users`;
  //   res.status(200).json({ success: true, data: result });
  // }
  // catch(err){
  //   res.status(500).json({
  //   message: err.message
  // })
  // }
};

const getOneUser = (req, res) => {
  let { id } = req.params;

  let users = fs.readFileSync(usersPath, "utf-8");
  let parsedUsers = JSON.parse(users);
  const foundUser = parsedUsers.find((user) => user.id === id);

  if (foundUser) {
    delete foundUser.password;
    res.status(200).json({ message: "User found", data: foundUser });
  } else {
    res.status(400).json({ message: "User with this ID is not exist" });
  }
};

const register = async (req, res) => {
  const { error, value } = validator.registerSchema.validate(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const { username, password, email } = value;

  const users = fs.readFileSync(usersPath, "utf-8");
  const parsedUsers = JSON.parse(users);

  const hashedpassword = await bcrypt.hash(password, 10);

  const newUser = {
    username,
    password: hashedpassword,
    email,
    id: crypto.randomUUID(),
  };

  parsedUsers.push(newUser);
  fs.writeFileSync(usersPath, JSON.stringify(parsedUsers));

  res.status(201).json({ message: "user successfully created", data: newUser });
};

const login = async (req, res) => {
  const { error, value } = validator.loginSchema.validate(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const { username, password } = value;

  const users = fs.readFileSync(usersPath, "utf-8");
  const parsedUsers = JSON.parse(users);

  const foundUser = parsedUsers.find((user) => user.username === username);

  if (!foundUser) {
    return res.status(400).json({ message: "user not found" });
  }

  
  const isPasswordValid = await bcrypt.compare(password, foundUser.password);

  if (!isPasswordValid) {
    return res.status(400).json({ message: "user not found" });
  }

  delete foundUser.password;

  
  const token = jwt.sign({id: foundUser.id},privatekey,{
    algorithm:"HS256",
    expiresIn: "5d"
  })

    delete foundUser.id;

  // console.log(token);
  
  res.status(200).json({
    message: "user successfully logged in",
    data: {...foundUser,token} 
  });
};

const removeUser = (req, res) => {
  const { error, value } = validator.deleteSchema.validate(req.body);

  // if (!id) {
  //   return res.status(400).json({ message: "User not found with this ID" });
  // }

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const id = value;


  const users = fs.readFileSync(usersPath, "utf-8");
  const parsedUsers = JSON.parse(users);

  const filteredUser = parsedUsers.filter((user) => user.id !== id);

  fs.writeFileSync(usersPath, JSON.stringify(filteredUser));

  return res.status(200).json({ message: "User removed successfully" });
};

export default {
  getAllUser,
  getOneUser,
  register,
  login,
  removeUser,
  privatekey,
};