# Employee Management System (EMS)

A React-based Employee Management System that provides separate dashboards and authentication flows for **Admins** and **Employees**.

## 🚀 Features

* 🔐 Employee and Admin login
* 👨‍💼 Separate Admin Dashboard
* 👨‍💻 Employee Dashboard
* 💾 LocalStorage-based data persistence
* 🔄 Login state maintained after page refresh
* 📊 Employee-specific dashboard data
* ⚛️ Built using React Context API
* 📱 Responsive user interface

## 🛠️ Technologies Used

- **React.js**
- **JSX**
- **Tailwind CSS**
- **Vite**
- **React Hooks**
  - `useState`
  - `useEffect`
  - `useContext`
- **Context API**
- **LocalStorage**

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/yourusername/EMS.git
```

Navigate to the project directory:

```bash
cd EMS
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at the local development URL provided by Vite.

## 🔑 Demo Login

### Admin

```text
Email: admin@me.com
Password: 123
```

### Employee

Employee credentials depend on the employee data stored in LocalStorage.

## 🔄 How It Works

The application uses React's **Context API** to share authentication and employee data across components.

Employee and admin data are stored in **LocalStorage**, allowing the application to retrieve the data when it loads.

The login process determines whether the user is an Admin or Employee and renders the appropriate dashboard.

```text
             Login
               │
        ┌──────┴──────┐
        │             │
      Admin        Employee
        │             │
        ▼             ▼
Admin Dashboard   Employee Dashboard
```

## 📌 Future Improvements

* Add employee creation and deletion
* Add task assignment functionality
* Add task status tracking
* Improve authentication and security
* Add backend/database integration
* Add protected routes
* Improve UI and responsiveness
* Deploy the application


⭐ If you find this project useful, consider giving it a star!
