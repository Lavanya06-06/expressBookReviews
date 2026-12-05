const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req, res) => {
  let username=req.body.username;
  let password=req.body.password;

  if(!username || !password){
    return res.status(400).json({message: "Username and password are required"});
  }
  if(!isValid(username)){
    return res.status(400).json({message: "Username already exists"});
  }
  users.push({username: username, password: password});
  return res.status(200).json({ message: "User registered successfully" });
});

// Get the book list available in the shop
public_users.get('/', function (req, res) {
  return res.status(200).json({ message: "Book list retrieved successfully", books: books });
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  let isbn = req.params.isbn;
  return res.status(300).json({ message: "Book details for ISBN " + isbn + " retrieved successfully", book: books[isbn] });
});

// Get book details based on author
public_users.get('/author/:author', function (req, res) {
  let author = req.params.author;
  let filteredbooks = Object.values(books).filter((book) => book.author.toLowerCase() === author.toLowerCase());
  return res.status(300).json({ message: "Books by author " + author + " retrieved successfully", books: filteredbooks });
});

// Get all books based on title
public_users.get('/title/:title', function (req, res) {
  let title = req.params.title;
  let filteredbooks = Object.values(books).filter((book) => { return book.title.toLowerCase() === title.toLowerCase() });
  return res.status(300).json({ message: "Books by title " + title + " retrieved successfully", books: filteredbooks });
});

//  Get book review
public_users.get('/review/:isbn', function (req, res) {
  let isbn = req.params.isbn;
  let book = books[isbn];
  if (book) {
    return res.status(200).json({ message: "Reviews for book with ISBN " + isbn + " retrieved successfully", reviews: book.reviews });
  } else {
    return res.status(404).json({ message: "Book with ISBN " + isbn + " not found" });
  }
});

module.exports.general = public_users;
