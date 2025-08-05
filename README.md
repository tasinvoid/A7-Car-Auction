# A7-Car-Auction
### 🚗 React Car Auctio [http://roomy-crayooooooon.surge.sh/]

A dynamic web application for a car auction, built with React. This project provides a seamless single-page experience for users to browse a collection of cars, select their favorites, and see the total cost in a real-time updating shopping cart.

---

### ✨ Features

* **Dynamic Car Listings:** 🖼️ Browse a wide selection of cars, each with an image, name, and price displayed in a clean card format.
* **Interactive Shopping Cart:** 🛒 Users can mark cars they want to purchase, which instantly adds them to a persistent shopping cart.
* **Real-time Price Calculation:** 💰 The total price of all selected cars is automatically calculated and updated on the fly, providing a transparent and immediate overview of the total cost.
* **Component-Based UI:** ⚛️ The application is built using a modern component-based architecture with React, ensuring a modular, reusable, and maintainable codebase.
* **Responsive Design:** 📱 The user interface is designed to be fully responsive and accessible on various devices, from desktops to mobile phones.

---

### 🛠️ Technologies Used

* **React:** The core JavaScript library for building the user interface.
* **JavaScript (ES6+):** The programming language used for all application logic.
* **State Management:** Utilizes React's built-in state management (`useState`, Context API) to handle the shopping cart and total price updates.
* **CSS:** The project uses modular CSS for styling, ensuring a clean separation of concerns.

### 💡 How It Works

This project functions as a single-page application (SPA) where the UI is broken down into reusable components.

1.  **Initial Render:** The `App` component fetches and renders a list of `CarCard` components, each representing a car.
2.  **State Management:** The state of the shopping cart (the list of selected cars and the total price) is managed in a parent component or a central context.
3.  **User Interaction:** When a user interacts with a `CarCard` (e.g., clicks a "Mark" button), an event handler is triggered.
4.  **UI Update:** This event handler updates the application's state. React detects the state change and automatically re-renders the `ShoppingCart` component and the component displaying the total price, reflecting the new information in real time without a page reload.
