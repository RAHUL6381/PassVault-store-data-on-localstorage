# PassVault

PassVault is a local password manager built with React (using Vite) that
runs entirely in the browser. It stores all password data in the
browser's `localStorage`, eliminating the need for any backend or
external
database[\[1\]](https://github.com/PawanSirsat/Password-Manager-React#:~:text=The%20app%20features%20an%20automatic,external%20servers%20or%20cloud%20storage).
This means data is saved on the user's device only and persists across
browser sessions (MDN notes localStorage is *"well established and works
across many devices and browser
versions"*[\[2\]](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage#:~:text=This%20feature%20is%20well%20established,across%20browsers%20since%20%E2%81%A8July%202015%E2%81%A9)).
In short, PassVault works offline in any modern browser (Chrome,
Firefox, Edge, Safari, etc.), but data will **not** sync between
devices.

## Features

- **Save, Edit, Delete:** Full CRUD for password entries (you can
  create, update, or remove entries in the app UI).
- **Form Validation:** Enforced via HTML attributes (e.g. `minlength`).
  Usernames must be ≥4 characters and passwords ≥8 characters, otherwise
  form submission is
  blocked[\[3\]](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/minlength#:~:text=The%20,value%20of%200%20or%20higher).
- **Password Visibility Toggle:** An eye icon toggles the password input
  between masked (`type="password"`) and plain text (`type="text"`),
  letting users easily show or hide the password.
- **Copy to Clipboard:** Click a button to copy the password to the
  clipboard. This uses the Web Clipboard API (e.g.
  `navigator.clipboard.writeText()`), which is supported in modern
  browsers[\[4\]](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText#:~:text=This%20feature%20is%20well%20established,across%20browsers%20since%20%E2%81%A8March%202020%E2%81%A9).
- **Notifications:** The app uses *react-hot-toast* for feedback.
  Actions like saving or deleting entries trigger brief, lightweight
  toast notifications (react-hot-toast is a highly configurable,
  lightweight React notifications
  library[\[5\]](https://react-hot-toast.com/#:~:text=Hot%20by%20default)).

## Tech Stack

- **React** -- JavaScript UI library for building component-based
  interfaces[\[6\]](https://react.dev/#:~:text=React).
- **Vite** -- Blazing-fast development build tool and dev server (powers
  the React
  setup)[\[7\]](https://vite.dev/#:~:text=Vite%20is%20a%20blazing%20fast,next%20generation%20of%20web%20applications).
- **Tailwind CSS** -- A modern utility-first CSS framework for
  styling[\[8\]](https://tailwindcss.com/#:~:text=Rapidly%20build%20modern%20websites%20without,ever%20leaving%20your%20HTML).
- **Browser** `localStorage` -- Web Storage API for client-side
  persistence[\[2\]](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage#:~:text=This%20feature%20is%20well%20established,across%20browsers%20since%20%E2%81%A8July%202015%E2%81%A9).
- **React Hot Toast** -- A lightweight React library for toast
  notifications[\[5\]](https://react-hot-toast.com/#:~:text=Hot%20by%20default).

## Folder Structure

    Password_Manager - api storage/
    ├── public/
    │   ├── icons/
    │   │   ├── eye.png
    │   │   └── eyecross.png
    │   └── vite.svg
    │
    ├── src/
    │   ├── assets/
    │   │   └── react.svg
    │   │
    │   ├── components/
    │   │   ├── Footer.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── PassManager.jsx
    │   │   ├── SemiNav.jsx
    │   │   └── test.jsx
    │   │
    │   ├── App.css
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    │
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── README.md
    └── vite.config.js

## Setup & Installation {#setup-installation}

1.  **Clone the repo:**
    `git clone https://github.com/your-username/PassVault.git`
2.  **Install dependencies:** `npm install`
3.  **Start the dev server:** `npm run dev` -- this launches the app on
    `http://localhost:5173` by
    default[\[9\]](https://vite.dev/guide/#:~:text=npm%20install%20npm%20run%20dev).
4.  **Open in browser:** Navigate to `http://localhost:5173` to use
    PassVault.

## Browser Support

PassVault relies on the **Web Storage API (localStorage)**, which is
supported in all modern
browsers[\[2\]](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage#:~:text=This%20feature%20is%20well%20established,across%20browsers%20since%20%E2%81%A8July%202015%E2%81%A9).
MDN notes that `localStorage` is *"well established"* and has been
available across browsers since
2015[\[2\]](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage#:~:text=This%20feature%20is%20well%20established,across%20browsers%20since%20%E2%81%A8July%202015%E2%81%A9).
(No special plugins are needed.) Note that if the browser blocks storage
(e.g. in some private modes), PassVault won't be able to save data.

## Important Notes

- **Local Data Only:** All data is saved to **the current browser on
  this device**. There is no backend or syncing. If you clear your
  browser data or open PassVault on a different browser/device, your
  saved passwords will not be available.
- **Security:** Data is stored in plain text in `localStorage` (no
  encryption). Treat PassVault as a convenience tool: secure your
  device/browser (e.g. use a strong device password or OS encryption)
  since PassVault itself does not protect against someone else reading
  your localStorage data.

