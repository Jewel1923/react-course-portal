# React Course Portal

A multi-page course catalogue built with **React** and **React Router**, with client-side routing,
hooks and data loaded at runtime.

**Live demo:** https://educational-website-jewel.netlify.app

## What it does

- Six client-side routes (`/`, `/home`, `/support`, `/show`, `/about`, and a 404 catch-all)
- Course data fetched from `courses.json` with `useEffect` and held in `useState`
- Component-per-feature structure: Header, Home, Homepage, Courses, ShowCourses, Inventory,
  About, Footer, NotFound

## Built with

React - React Router v5 - React Bootstrap - Bootstrap 5 - Create React App

## Repository layout

| Path | Contents |
| --- | --- |
| `src/` | Application source: components and their stylesheets |
| `public/` | `courses.json` and static icons |
| `build/` | The compiled bundle that is currently deployed |

## About the source

This project was deployed to Netlify in 2021 by uploading a build, and the original project
folder was not kept. The contents of `src/` were recovered from the **source maps published
alongside that build**, so the component code and stylesheets are the original files as written.

What was *not* recovered is the build configuration - there is no `package.json` here, and the
dependency versions below are read from the import statements rather than from a lockfile. To run
it locally, create a fresh Create React App project, drop `src/` and `public/` into it, and install:

```bash
npx create-react-app course-portal
cd course-portal
npm install react-router-dom@5 react-bootstrap bootstrap
```

Then replace the generated `src/` and `public/` with the ones from this repository.

## Note

Built in 2021 during the Programming Hero web development course.
