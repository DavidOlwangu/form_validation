# Form Validation Project

A responsive registration portal built using **HTML5, CSS3, and Vanilla JavaScript**. The project demonstrates how to create a professional account registration interface with client-side form validation, password visibility controls, and responsive styling.

## 🚀 Features

- **Professional Registration Interface:** A centred registration card with a thin outer border, subtle shadow, and modern styling.
- **Responsive Design:** A two-column layout on larger screens that adapts to smaller tablet and mobile screens.
- **Personal Information:** Collects first name, surname, national ID number, date of birth, phone number, and email address.
- **Account Information:** Collects username, password, and password confirmation.
- **Form Validation:** Checks required fields and validates the information entered before accepting submission.
- **Password Visibility:** Allows users to show or hide their passwords using eye icons.
- **Terms and Conditions:** Requires users to agree to the terms and conditions before submitting.
- **Error Feedback:** Displays validation messages below the relevant fields.
- **Success Message:** Displays a confirmation message when all validation checks pass.
- **Reset Functionality:** Allows users to clear the form and reset validation messages.
- **Automatic Footer Year:** Uses JavaScript to display the current year.

## 🛠️ Technologies Used

- **HTML5:** Provides the structure and content of the registration page.
- **CSS3:** Handles the layout, colours, borders, typography, shadows, transitions, and responsive design.
- **Vanilla JavaScript:** Implements form validation, password visibility, event handling, and dynamic messages.
- **Google Fonts (Inter):** Provides the typography.
- **Font Awesome:** Provides the interface icons.

## 📁 Project Structure

The project uses three separate files:

```text
Form_validation/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

### File Responsibilities

| File | Purpose |
|---|---|
| `index.html` | Defines the registration form structure and content. |
| `style.css` | Controls the appearance and responsive layout. |
| `script.js` | Handles form validation and interactive functionality. |
| `README.md` | Documents the project and explains how to use it. |

## 📝 How It Works

### 1. Page Loading

The browser loads `index.html`, which connects the external CSS and JavaScript files.

### 2. User Input

The user enters personal information and account details in the registration form.

### 3. Form Submission

When the user clicks the **Create Account** button, JavaScript intercepts the form submission and validates the entered information.

### 4. Validation Process

The application checks the following:

- First name and surname must contain at least two characters.
- National ID number must contain 7 or 8 digits.
- Date of birth must be provided and must be in the past.
- Phone number must match the supported Kenyan phone number format.
- Email address must follow a basic email format.
- Username must contain at least four characters.
- Password must contain at least eight characters, including a letter and a number.
- Confirm password must match the original password.
- The user must agree to the Terms and Conditions.

### 5. Error Handling

If any validation check fails, the application displays an appropriate error message below the relevant field.

### 6. Successful Validation

If all validation requirements are satisfied, a success message is displayed.

**Note:** Successful validation does not create an actual user account or save registration information. The project currently demonstrates front-end validation only.

## 🎨 User Interface and Responsiveness

The registration page uses a clean blue-and-white colour scheme.

Its interface includes:

- A centred registration card.
- A thin border surrounding the complete registration content.
- Separate Personal Information and Account Information sections.
- Consistent input dimensions and spacing.
- Interactive password visibility buttons.
- Clear validation and success messages.
- Responsive layouts for desktop, tablet, and mobile devices.

## ▶️ How to Run the Project

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Ensure that `index.html`, `style.css`, and `script.js` are in the same folder.
4. Open `index.html` in a web browser.
5. Alternatively, use the **Live Server** extension in Visual Studio Code to run the page locally.

## 🔮 Future Improvements

The following features can be added as the project develops:

- Backend integration for actual user registration.
- Database integration for securely storing user information.
- User login and authentication.
- Password recovery functionality.
- Email or phone number verification.
- A functional Terms and Conditions page.
- A functional Privacy Policy page.
- Server-side validation and secure password hashing.

## 👨‍💻 Author

**David Olwangu**

## 📄 License

This project is intended for learning and educational purposes. You may modify and extend it for your own learning projects.