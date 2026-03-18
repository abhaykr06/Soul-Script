# ✍️ SoulScript

**SoulScript** is a modern, full-stack blogging platform where ideas turn into beautifully crafted stories.
It provides a seamless experience for writing, editing, and reading content with a clean UI and smooth user flow.

---

## 🌟 Overview

SoulScript is designed for writers and readers who value simplicity and elegance.
It combines a **powerful rich text editor**, **secure authentication**, and a **modern dark-themed interface** to create a premium blogging experience.

---

## 🚀 Features

### 🔐 Authentication

* Secure Login & Signup using Appwrite
* Protected routes for authenticated users

### ✍️ Content Management

* Create, edit, and delete posts
* Upload featured images
* Auto-generated slugs for clean URLs

### 📖 Reading Experience

* Clean, distraction-free reading UI
* Responsive layout for all devices
* Smooth navigation between pages

### 🎨 UI/UX

* Modern dark theme design
* Animated components for better engagement
* Responsive and mobile-friendly layout

### ⚡ Performance

* Fast loading with Vite
* Optimized state management using Redux Toolkit

---

## 🛠️ Tech Stack

| Category | Technology Used          |
| -------- | ------------------------ |
| Frontend | React (Vite)             |
| State    | Redux Toolkit            |
| Routing  | React Router DOM         |
| Backend  | Appwrite                 |
| Styling  | Tailwind CSS             |
| Editor   | TinyMCE Rich Text Editor |

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally:

```bash
# 1. Clone the repository
git clone https://github.com/your-username/soulscript.git

# 2. Navigate to project directory
cd soulscript

# 3. Install dependencies
npm install

# 4. Run development server
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file in the root directory and add the following:

```
VITE_APPWRITE_URL=your_appwrite_url
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
VITE_APPWRITE_BUCKET_ID=your_bucket_id
```

---

## 📂 Project Structure

```
src/
│
├── Appwrite/         # API services (Auth & Database)
├── Component/        # Reusable UI components
├── Pages/            # Page-level components
├── Store/            # Redux store & slices
├── conf/             # Configuration files
├── assets/           # Static assets
└── main.jsx          # Entry point
```

---

## 🎯 Key Functionalities

* 🔄 Dynamic routing with React Router
* 📦 Centralized state management using Redux
* 🧠 Rich text editing with TinyMCE
* ☁️ Backend powered by Appwrite (Auth + Database + Storage)
* 🎨 Tailwind CSS for modern UI styling

---

## 🚧 Future Improvements

* 💬 Comment system
* ❤️ Like & bookmark posts
* 🔍 Search & filtering
* 👤 User profiles
* 📊 Dashboard analytics
* 🌐 Public author pages

---

## 🤝 Contributing

Contributions are welcome!

Steps:

1. Fork the repository
2. Create your feature branch

   ```bash
   git checkout -b feature/your-feature
   ```
3. Commit your changes

   ```bash
   git commit -m "Added new feature"
   ```
4. Push to your branch

   ```bash
   git push origin feature/your-feature
   ```
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Abhay Kumar**
* Live: https://soul-script-app.vercel.app/
* GitHub: https://github.com/abhaykr06
* LinkedIn: https://linkedin.com/in/abhaykumar06

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!
It helps others discover the project and motivates further improvements.

---

## 💡 Inspiration

SoulScript is inspired by modern blogging platforms like Medium and Dev.to, focusing on simplicity, readability, and user experience.

---
