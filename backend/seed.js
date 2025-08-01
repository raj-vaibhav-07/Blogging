import mongoose from "mongoose";
import dotenv from "dotenv";
import { Blog } from "./models/blog.model.js"; // update path if needed

dotenv.config();

const MONGO_URL = process.env.MONOG_URI;

const sampleBlogs = [
  {
    title: "Understanding JavaScript Closures",
    blogImage: {
      public_id: "js_closure_001",
      url: "https://i.pinimg.com/1200x/dd/5d/b9/dd5db9a8ec59f3fa90f21887e928c486.jpg",
    },
    category: "JavaScript",
    about:
      "Closures are a fundamental concept in JavaScript. They allow inner functions to access variables from outer functions even after the outer function has executed. This blog explores how closures work, their use cases, and potential pitfalls. Understanding closures is crucial for mastering advanced JavaScript patterns, especially in asynchronous programming and functional design.",
    adminName: "Alice Johnson",
    adminPhoto:
      "https://i.pinimg.com/1200x/e7/d3/91/e7d39166af411b9b7973f9062b448d8b.jpg",
    createdBy: "64f8c5f34dc2b9001e8b9876",
  },
  {
    title: "A Guide to MongoDB Aggregation",
    blogImage: {
      public_id: "mongo_agg_001",
      url: "https://i.pinimg.com/1200x/c3/d5/f6/c3d5f6e131e3a3e029359c66e9a3a890.jpg",
    },
    category: "Database",
    about:
      "MongoDB's aggregation framework allows powerful data analysis directly within your database. In this article, we cover stages like `$match`, `$group`, `$project`, and `$sort`, with practical examples for blogs, users, and analytics. This guide will give you a solid foundation for writing complex queries efficiently.",
    adminName: "Bob Carter",
    adminPhoto:
      "https://i.pinimg.com/736x/2b/64/b0/2b64b0db3cb8c7d890aa8e9d1509a476.jpg",
    createdBy: "64f8c5f34dc2b9001e8b9876",
  },
  {
    title: "10 VS Code Extensions Every Developer Needs",
    blogImage: {
      public_id: "vscode_ext_001",
      url: "https://i.pinimg.com/1200x/13/23/cc/1323cc25d588363a541edb3628b82dd1.jpg",
    },
    category: "Tools",
    about:
      "Visual Studio Code is a powerful editor, and with the right extensions, it becomes unstoppable. This post lists 10 must-have extensions for better productivity, debugging, and code management. Learn how Prettier, ESLint, Live Server, and others can improve your dev workflow.",
    adminName: "Carla White",
    adminPhoto:
      "https://i.pinimg.com/736x/46/6c/17/466c176fa7079a68befbbabec50bda48.jpg",
    createdBy: "64f8c5f34dc2b9001e8b9876",
  },
  {
    title: "Getting Started with Tailwind CSS",
    blogImage: {
      public_id: "tailwind_start_001",
      url: "https://i.pinimg.com/1200x/99/dd/b6/99ddb6c710178e5b86ddf84882f0459e.jpg",
    },
    category: "CSS",
    about:
      "Tailwind CSS is a utility-first framework for rapidly building modern websites. This blog explains how to set up Tailwind in your React project, use utility classes effectively, and customize themes for scalable design systems.",
    adminName: "David Lee",
    adminPhoto:
      "https://i.pinimg.com/736x/9d/7b/05/9d7b059a8aecb990dd40d69efdeacdcd.jpg",
    createdBy: "64f8c5f34dc2b9001e8b9876",
  },
  {
    title: "Async/Await vs Promises in Node.js",
    blogImage: {
      public_id: "async_vs_promise",
      url: "https://i.pinimg.com/1200x/15/fa/07/15fa0734ef0090f60990a8485ca4aa02.jpg",
    },
    category: "Node.js",
    about:
      "Async/Await makes asynchronous code easier to write and read. This article compares it with Promises, highlights error handling techniques, and shows best practices for working with async logic in Express apps.",
    adminName: "Eva Thomas",
    adminPhoto:
      "https://i.pinimg.com/736x/f6/ff/a1/f6ffa11d3391004c19e2a20387d61151.jpg",
    createdBy: "64f8c5f34dc2b9001e8b9876",
  },
  {
    title: "Building a REST API with Express",
    blogImage: {
      public_id: "express_api_build",
      url: "https://res.cloudinary.com/demo/image/upload/v1690991010/express-api.jpg",
    },
    category: "Backend",
    about:
      "In this beginner-friendly blog, you’ll learn how to build a RESTful API with Express, structure routes, connect to MongoDB, and test endpoints with Postman. It’s a great foundation for full-stack development.",
    adminName: "Frank Murphy",
    adminPhoto:
      "https://res.cloudinary.com/demo/image/upload/v1690991111/admin6.jpg",
    createdBy: "64f8c5f34dc2b9001e8b9876",
  },
  {
    title: "State Management in React with Context API",
    blogImage: {
      public_id: "react_context_api",
      url: "https://res.cloudinary.com/demo/image/upload/v1690991212/context-api.jpg",
    },
    category: "React",
    about:
      "Managing state across components can be complex. This post explains how the Context API in React works, when to use it, and how to combine it with hooks like `useContext` and `useReducer` to avoid prop drilling.",
    adminName: "Grace Kim",
    adminPhoto:
      "https://res.cloudinary.com/demo/image/upload/v1690991313/admin7.jpg",
    createdBy: "64f8c5f34dc2b9001e8b9876",
  },
  {
    title: "Deploying a MERN App on Render",
    blogImage: {
      public_id: "deploy_render_mern",
      url: "https://res.cloudinary.com/demo/image/upload/v1690991414/deploy-render.jpg",
    },
    category: "DevOps",
    about:
      "Deploying full-stack apps is easier than ever with Render. This article walks through deploying a MERN stack application, connecting environment variables, setting build commands, and managing MongoDB Atlas.",
    adminName: "Henry Park",
    adminPhoto:
      "https://res.cloudinary.com/demo/image/upload/v1690991515/admin8.jpg",
    createdBy: "64f8c5f34dc2b9001e8b9876",
  },
  {
    title: "Introduction to JWT Authentication",
    blogImage: {
      public_id: "jwt_auth_001",
      url: "https://res.cloudinary.com/demo/image/upload/v1690991616/jwt-auth.jpg",
    },
    category: "Security",
    about:
      "JWT (JSON Web Tokens) are a compact and secure way to transmit user identity in web apps. This guide explains how JWT works, how to implement login/register flows, and how to secure your APIs in Node.js using tokens.",
    adminName: "Isla Reynolds",
    adminPhoto:
      "https://res.cloudinary.com/demo/image/upload/v1690991717/admin9.jpg",
    createdBy: "64f8c5f34dc2b9001e8b9876",
  },
  {
    title: "Mastering Git for Beginners",
    blogImage: {
      public_id: "git_guide_001",
      url: "https://res.cloudinary.com/demo/image/upload/v1690991818/git-guide.jpg",
    },
    category: "Version Control",
    about:
      "Git is an essential tool for developers. This post covers the basic commands like `clone`, `commit`, `push`, and `branch`, and also provides workflow tips for collaborating on GitHub.",
    adminName: "Jack Stevens",
    adminPhoto:
      "https://res.cloudinary.com/demo/image/upload/v1690991919/admin10.jpg",
    createdBy: "64f8c5f34dc2b9001e8b9876",
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    await Blog.deleteMany(); // Clear previous data
    await Blog.insertMany(sampleBlogs);
    console.log("Sample blogs inserted!");
    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
};

seedDB();
