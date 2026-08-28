# 📝 My To-Do List App

A simple and clean to-do list mobile application built with **React Native** and **Expo**.

## 🚀 Features

- Add tasks with a title
- Delete tasks
- Strongly typed task structure (TypeScript)
- Clean and minimal UI

## 🛠️ Tech Stack

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- TypeScript

## 📦 Installation

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
npm install
npx expo start
```

## 📁 Project Structure

```
app/
  index.tsx   # Main screen with task list logic
```

## 🧱 Task Data Structure

Each task is represented as a TypeScript object:

```typescript
type Task = {
  id: string;
  title: string;
  done: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate: string | null;
  category: string;
};
```

## 🗺️ Roadmap

- [ ] Mark tasks as done (checkbox)
- [ ] Edit existing tasks
- [ ] Due dates & reminders
- [ ] Categories & priorities
- [ ] Persist data with AsyncStorage
- [ ] Calendar view

## 👤 Author

Made by ghaith krid
