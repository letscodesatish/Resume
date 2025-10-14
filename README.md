# Resume & Cover Letter Builder

This is a full-stack web application that helps users create a professional resume and cover letter quickly. The user enters their personal information, work experience, and education details into a simple web form, and the application generates downloadable `.docx` files.

## ✨ Features

- Simple and intuitive web interface built with React.
- Backend API powered by Python and Flask.
- Generates professional-looking resumes in `.docx` format.
- Client-server architecture for a smooth user experience.

## 🛠️ Tech Stack

*   **Frontend**: React.js
*   **Backend**: Python with Flask
*   **Document Generation**: `python-docx`

## 📂 Project Structure

```
.
├── Backend/
│   ├── api.py              # Flask web server
│   ├── resume_builder.py   # Core logic for creating documents
│   └── requirements.txt    # Python dependencies
└── Frontend/
    └── Resume Frontend/
        ├── src/            # React source code
        ├── package.json    # Frontend dependencies
        └── ...
```

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   Node.js 20.17.0 (which includes npm 11.6.1)
*   Python 3.11.9
*   `pip` (Python package installer)
*   vite@6.5.0 

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone <your-repository-url>
    cd "Resume Maker\Resume_Coverletter_Builder"
    ```

2.  **Set up the Backend:**
    ```sh
    cd Backend
    pip install -r requirements.txt
    ```

3.  **Set up the Frontend:**
    ```sh
    cd ../Frontend/Resume Frontend
    npm install
    ```

### Running the Application

You'll need to run the frontend and backend servers in separate terminals.

1.  **Start the Backend Server:**
    In the `Backend` directory, run:
    ```sh
    python api.py
    ```
    The server will start on `http://127.0.0.1:5001`.

2.  **Start the Frontend Server:**
    In the `Frontend/Resume Frontend` directory, run:
    ```sh
    npm run dev
    ```
    The React application will open in your browser, usually at `http://localhost:5173`.

# 🎉 First Stable Release (v1.0.0)

This release marks the first stable version of the **Resume & Cover Letter Builder** — a full-stack web application that helps users quickly generate professional resumes and cover letters in .docx format.

✨ **Highlights**
- Simple and intuitive React-based frontend
- Flask backend for handling resume generation
- Dynamic .docx document creation using `python-docx`
- Fully deployed: Frontend on Vercel | Backend on Render
- Streamlined client-server workflow

🛠 **Tech Stack**
- Frontend: React.js + Vite
- Backend: Python + Flask
- Document Generator: python-docx

🚀 **Live Deployment**
- Frontend: https://resume-maker-zeta-mauve.vercel.app/
- Backend: Deployed on Render

👥 **Contributors**
- [letscodesatish](https://github.com/letscodesatish)
- [unexperiencedone](https://github.com/unexperiencedone)


Now you can fill out the form and generate your resume!