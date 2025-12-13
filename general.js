const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();
public_users.post("/register", (req,res) => {
  const username = req.body.username;
  const password = req.body.password;
  if (username && password) {
    if (!isValid(username)) { 
      users.push({"username":username,"password":password});
      return res.status(200).json({message: "User successfully registred. Now you can login"});
    } else {
      return res.status(404).json({message: "User already exists!"});    
    }
  } 
  return res.status(404).json({message: "Unable to register user."});
});
// Get the book list available in the shop
public_users.get('/',function (req, res) {
  // Simulate async operation using Promise
  new Promise((resolve, reject) => {
    resolve(books);
  })
  .then((data) => res.send(JSON.stringify(data, null, 4)));
});
// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
  const isbn = req.params.isbn;
  new Promise((resolve, reject) => {
    if (books[isbn]) {
        resolve(books[isbn]);
    } else {
        reject("Book not found");
    }
  })
  .then((data) => res.send(data))
  .catch((err) => res.status(404).json({message: err}));
 });
  
// Get book details based on author
public_users.get('/author/:author',function (req, res) {
  const author = req.params.author;
  new Promise((resolve, reject) => {
    let output = [];
    for (let isbn in books) {
        if (books[isbn].author === author) {
            output.push(books[isbn]);
        }
    }
    resolve(output);
  })
  .then((data) => {
      if(data.length > 0) res.send(JSON.stringify(data, null, 4));
      else res.status(404).json({message: "No books found by this author"});
  });
});
// Get all books based on title
public_users.get('/title/:title',function (req, res) {
  const title = req.params.title;
  new Promise((resolve, reject) => {
    let output = [];
    for (let isbn in books) {
        if (books[isbn].title === title) {
            output.push(books[isbn]);
        }
    }
    resolve(output);
  })
  .then((data) => {
      if(data.length > 0) res.send(JSON.stringify(data, null, 4));
      else res.status(404).json({message: "No books found by this title"});
  });
});
//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
      res.send(books[isbn].reviews);
  } else {
      res.status(404).json({message: "Book not found"});
  }
});
module.exports.general = public_users;
