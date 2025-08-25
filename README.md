# 🤖 AI Chatbot  

An **AI-powered customer support multilingual chatbot** built with **FastAPI**, **React (Vite)**, and **Groq’s LLaMA 3.3 70B Versatile model**.  
It supports **context awareness** (remembers past conversations) and provides intelligent, human-like responses.  

---

## 🚀 Features  
- 🌐 **FastAPI backend** for scalable API services  
- 🎨 **React + Vite frontend** for fast and modern UI  
- 🧠 **LLaMA 3.3 70B (via Groq)** integration  
- 🗂️ **ChromaDB** for storing conversation history & context  
- 💬 **Contextual conversations** (remembers chat history)  
- 🌍 **Multi-lingual support** (chat in different languages)  
- 🔄 **Deployed on cloud**: Backend on **Render**, Frontend on **Vercel**  

---

## 🛠️ Tech Stack  
- **Backend:** FastAPI  
- **Frontend:** React + Vite  
- **LLM API:** Groq (LLaMA 3.3 70B Versatile)  
- **Database:** ChromaDB  
- **Deployment:** Render (backend), Vercel (frontend)  

---

## 📂 Project Structure  
AI-Chatbot/
│── backend/ # FastAPI backend
│ ├── main.py # API routes
│ ├── db/ # ChromaDB integration
│ ├── requirements.txt # Python dependencies
│
│── frontend/ # React + Vite frontend
│ ├── src/
│ ├── package.json
│
│── README.md # Documentation


---

## ⚙️ Installation  

### Backend (FastAPI + ChromaDB)  

cd backend
pip install -r requirements.txt
uvicorn main:app --reload

### Frontend (React + Vite)
cd frontend
npm install
npm run dev

## 🔑 Environment Variables
Create a .env file inside the backend folder:
GROQ_API_KEY="Your api key"
CHROMA_PATH="/tmp/chroma_db"
FRONTEND_URL=http://localhost:5173


## 🚀 Deployment 

### Backend (Render)
1. Push backend to **GitHub**  
2. Connect **Render** → create **Web Service**  
3. Add environment variables in Render dashboard  
4. Start service  

### Frontend (Vercel)
1. Push frontend to **GitHub**  
2. Connect **Vercel** → deploy project  
3. Update backend API URL in `src/config.js`  

---

## 📸 Screenshots

### Chatbot UI
![Chatbot UI](./src/assets/chat-ui.png)

### Conversation Example
![Conversation Example](./src/assets/chat-window.png)



---

## 📡 API Example

**Endpoint:**  
`POST /chat`

**Request Body:**
{
  "user_id": "123",
  "message": "Hello! How are you?"
}

**Response:**
{
  "response": "Hello 👋 I’m doing great! How can I help you today?",
  "history": ["Hello! How are you?"]
}

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!

## 📜 License
MIT License

## 📬 Contact  
For any inquiries or collaboration:  
- GitHub: Za-heer(https://github.com/Za-heer)  
- LinkedIn: za-heer-ali(https://www.linkedin.com/in/za-heer-ali/)  
- Mail to: mydocument783@gmail.com
