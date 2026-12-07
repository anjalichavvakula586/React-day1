# 🚀 25 Days of React.js – Day 01

\<h2 align="center">⚛️ React Fundamentals | Components | Props\</h2>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Day-01-orange?style=for-the-badge](https://img.shields.io/badge/Day-01-orange?style=for-the-badge)" />
&#x20; \<img src="[https://img.shields.io/badge/Challenge-25%20Days-blueviolet?style=for-the-badge](https://img.shields.io/badge/Challenge-25%20Days-blueviolet?style=for-the-badge)" />
&#x20; \<img src="[https://img.shields.io/badge/Status-Completed-success?style=for-the-badge](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)" />
\</p>

\<p align="center">
&#x20; \<b>Learning React one day at a time — building concepts, writing code, and improving problem-solving skills.\</b>
\</p>

---

## 🟠 01. Learning Objectives

Started my React.js journey by understanding the fundamentals of React and exploring how component-based development makes UI development easier and more organised.

### Topics Covered

- Introduction to React.js
- Why React is used
- Component-based architecture
- Basic React project structure
- Introduction to JSX
- Understanding the entry point of a React application
- Creating the first Hello World application
- Functional Components
- Component naming conventions
- Parent and Child Components
- Component reusability
- Props and their purpose
- Passing data from parent to child
- Receiving props using function parameters
- Props immutability
- Props destructuring

---

## 🔵 02. Concepts in Detail

### ⚛️ React Fundamentals

- React is a JavaScript library used to build user interfaces.
- React follows a component-based architecture.
- Components help divide an application into smaller, reusable UI pieces.
- JSX allows us to write HTML-like syntax inside JavaScript.

### 🧩 Functional Components

- Functional components are JavaScript functions that return JSX.
- Component names should start with an uppercase letter.
- Components can be reused throughout an application.
- Components can be nested inside other components.

### 📦 Props

- Props stands for properties.
- Props are used to pass data from parent components to child components.
- Props are read-only.
- Different values can be passed to the same reusable component.
- Props can be received using `props` or object destructuring.

---

## 🟢 03. Hands-On Practice & UI Outputs

### Task 01 – Hello World Application

**Objective:** Create and execute the first React application.

**What I implemented:**

- Created a basic React application.
- Displayed a Hello World message.
- Understood the basic rendering process.

**Expected UI Preview:**

```text
┌──────────────────────────────┐
│                              │
│         Hello React!         │
│                              │
└──────────────────────────────┘
```

### Task 02 – Functional Component

**Objective:** Create a functional component and render it inside the application.

**What I implemented:**

- Created a functional component.
- Returned JSX from the component.
- Rendered the component inside the parent component.

**Expected UI Preview:**

```text
┌──────────────────────────────┐
│                              │
│       Welcome to React       │
│                              │
└──────────────────────────────┘
```

### Task 03 – Student Component

**Objective:** Create a reusable Student component.

**What I implemented:**

- Created a Student component.
- Displayed student information.
- Understood how components represent individual UI sections.

**Expected UI Preview:**

```text
┌──────────────────────────────┐
│       Student Details        │
│                              │
│       Name: Anjali            │
│       Class: B.Tech           │
│                              │
└──────────────────────────────┘
```

### Task 04 – Passing Props

**Objective:** Pass student information from the parent component to the child component.

**What I implemented:**

- Passed student name and age through props.
- Received props inside the Student component.
- Displayed dynamic student information.

**Expected UI Preview:**

```text
┌──────────────────────────────┐
│        Student Details       │
│                              │
│  Name: Anjali   Age: 20      │
│  Name: Priya    Age: 21      │
│  Name: Sravya   Age: 19      │
│                              │
└──────────────────────────────┘
```

### Task 05 – Component Reusability

**Objective:** Reuse the same component with different prop values.

**What I implemented:**

- Rendered the same Student component multiple times.
- Passed different names and ages.
- Avoided writing separate components for every student.

**Expected UI Preview:**

```text
┌──────────────────────────────┐
│         Student List         │
│                              │
│  👩 Anjali       Age: 20     │
│  👩 Priya        Age: 21     │
│  👩 Sravya       Age: 19     │
│                              │
└──────────────────────────────┘
```

> Note: The previews above illustrate the expected output. Replace them with actual screenshots of your completed browser UI when available.

---

## 🟣 04. Important Code Example

### Reusable Student Component

```jsx
function Student(props) {
  return (
    <div>
      <h2>Name: {props.name}</h2>
      <p>Age: {props.age}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <Student name="Anjali" age={20} />
      <Student name="Priya" age={21} />
      <Student name="Sravya" age={19} />
    </div>
  );
}

export default App;
```

### Receiving Props Using Destructuring

```jsx
function Student({ name, age }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{age}</p>
    </div>
  );
}
```

---

## 🟡 05. Interview Preparation

Practised the following questions through a mock technical interview.

1. What are React components?
2. Why do we use components?
3. What are functional components?
4. What are props in React?
5. Why are props used?
6. Are props mutable or immutable?
7. Can child components directly modify props?
8. Can we reuse components with different props?
9. What is the difference between `name="Anjali"` and `name={"Anjali"}`?
10. What are parent and child components?
11. What happens if we access props without receiving them?
12. What is the difference between props and state?
13. What is object destructuring?

**Practice Method:** Concept explanation + code examples + mock interview + answer evaluation.

---

## 🟤 06. Key Takeaways

| Topic                 | What I Learned                        |
| --------------------- | ------------------------------------- |
| React                 | Building user interfaces              |
| JSX                   | Writing UI using JavaScript syntax    |
| Components            | Reusable UI building blocks           |
| Functional Components | Functions returning JSX               |
| Props                 | Passing data between components       |
| Immutability          | Props should not be modified directly |
| Destructuring         | Extracting properties from objects    |

---

## 🛠️ 07. Technologies & Tools

\<p>   \<img src="[https://img.shields.io/badge/React.js-20232A?style=flat&logo=react&logoColor=61DAFB](https://img.shields.io/badge/React.js-20232A?style=flat\&logo=react\&logoColor=61DAFB)" />   \<img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat\&logo=javascript\&logoColor=black)" />   \<img src="[https://img.shields.io/badge/JSX-61DAFB?style=flat&logo=react&logoColor=black](https://img.shields.io/badge/JSX-61DAFB?style=flat\&logo=react\&logoColor=black)" />   \<img src="[https://img.shields.io/badge/VS%20Code-007ACC?style=flat&logo=visualstudiocode&logoColor=white](https://img.shields.io/badge/VS%20Code-007ACC?style=flat\&logo=visualstudiocode\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/Git-F05032?style=flat&logo=git&logoColor=white](https://img.shields.io/badge/Git-F05032?style=flat\&logo=git\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white](https://img.shields.io/badge/GitHub-181717?style=flat\&logo=github\&logoColor=white)" /> \</p>

---

## 📅 08. 25-Day Learning Progress

| Day   | Topics                             | Status |
| ----- | ---------------------------------- | ------ |
| 01    | Fundamentals, Components & Props   | ✅      |
| 02    | JSX Expressions, Lists & Keys      | ⏳      |
| 03–25 | Advanced React Concepts & Projects | 🔜     |

---

## ❤️ 09. Learning Reflection

Day 01 helped me understand the foundation of React development.

Instead of just memorising definitions, I focused on understanding components, passing data using props, and practising component reusability through small coding exercises.

I also evaluated my understanding through a mock interview and identified concepts that need revision.

**Consistency over perfection. Learning, practising, and improving every day!**

\<p align="center">
&#x20; \<b>🌱 One Day Down. 24 More Days to Go! 🚀\</b>
\</p>
