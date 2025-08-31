# 🏠 CribConcierge

**CribConcierge** is an innovative real estate platform that combines immersive virtual reality tours with AI-powered chat assistance for an enhanced property browsing experience. The platform features a modern React frontend with an intelligent Python backend, making property exploration intuitive and engaging.

## ✨ Key Features

### 🏘 **Real Estate Property Management**

- **Comprehensive Property Listings**: Detailed property information with pricing, amenities, and descriptions
- **Advanced Image Storage**: MongoDB GridFS integration for efficient image handling and retrieval
- **Property Search & Filtering**: Advanced filtering capabilities for property discovery
- **Property Dashboard**: Clean, responsive interface for managing and viewing properties

### 🕶 **Immersive VR Tours**

- **360° Virtual Reality Tours**: Built with A-Frame for immersive property exploration
- **Room-by-Room Navigation**: Seamless transitions between Kitchen, Bedroom, Bathroom, and Living Room
- **Interactive Controls**: Click-based and keyboard navigation with smooth transitions
- **Real Photo Integration**: Supports both regular photos and 360° panoramic images
- **Accessible URLs**: Direct access via `/tour/:propertyId` for easy sharing

### 🤖 **AI-Powered Chat Assistant**

- **RAG (Retrieval-Augmented Generation)**: Powered by LangChain with FAISS vector store
- **Google Gemini 2.0 Flash**: Advanced natural language understanding and generation
- **Context-Aware Responses**: Conversational memory for intelligent follow-up questions
- **Interactive Property Cards**: AI responses include interactive property recommendations
- **Smart System Prompts**: Specialized for real estate domain expertise

### 🎤 **Voice Assistant Integration**

- **Speech Recognition**: Browser-based voice commands for hands-free navigation
- **VR Tour Voice Control**: Navigate rooms using natural language ("go to kitchen", "describe this room")
- **Text-to-Speech**: Voice responses for enhanced accessibility
- **Command Suggestions**: Built-in help system with voice command examples

## 🏗 **Technical Architecture**

### **Frontend Stack**

```
Framework:      React + TypeScript + Vite
UI Library:     Radix UI + Tailwind CSS + shadcn/ui
VR Engine:      A-Frame for 360° property tours
State:          React Hooks
Routing:        React Router v6
Voice:          Web Speech API
Icons:          Lucide React
Build Tool:     Bun
```

### **Backend Stack**

```
Framework:      Flask (Python)
Database:       MongoDB (for property data & images)
AI:            Google Gemini Pro
Chat:          Flask-SocketIO for real-time communication
Image Service:  Flask-based image handling
APIs:          RESTful endpoints with CORS
```

### **Development Tools**

```
Package Mgmt:   npm (frontend) + pip (backend)
Development:    Vite dev server + Flask debug mode
Linting:        ESLint + TypeScript
Environment:    PowerShell automation scripts
```

## 🚀 **Quick Start**

### **Prerequisites**

- **Python** with pip (recommended: Anaconda)
- **Node.js** with npm
- **MongoDB** (local installation)
- **Google API Key** (for Gemini AI)
- **Bun** (for frontend package management)

### **1. Clone & Setup**

```bash
git clone https://github.com/lakshyagrg23/CribConcierge.git
cd CribConcierge
```

### **2. Environment Configuration**

Create `.env` file in `backend/` directory:

```env
GOOGLE_API_KEY="your-google-gemini-api-key"
MONGODB_URI="mongodb://localhost:27017/imageupload"
```

### **3. Automated Development Start**

**Setup & Start:**

```bash
# Backend Setup (Terminal 1)
cd backend
conda create -n cribconcierge python=3.9  # or your preferred Python version
conda activate cribconcierge
pip install -r requirements.txt
python app_integrated.py

# Frontend Setup (Terminal 2)
cd frontend
bun install  # or npm install
bun run dev  # or npm run dev
```

### **4. Access the Application**

- **Frontend**: http://localhost:5173 (Vite dev server)
- **Backend API**: http://localhost:5090
- **VR Tours**: http://localhost:5173/tour/:propertyId

## 🔧 **Implementation Highlights**

### **VR Tour System**

- **Room Mapping Architecture**:
  ```
  roomPhotoId        → Bedroom
  drawingRoomPhotoId → Living Room
  kitchenPhotoId     → Kitchen
  bathroomPhotoId    → Bathroom
  ```
- **A-Frame Integration**: Custom components for scene management and transitions
- **Image Loading**: Progressive loading with error handling and fallbacks
- **Voice Navigation**: Natural language commands integrated with VR controls

### **AI Chat System**

- **RAG Pipeline**: `Property Data → Embeddings → Vector Search → LLM Response`
- **Memory Management**: Conversation buffer for context-aware interactions
- **Enhanced Responses**: Includes interactive property cards and VR tour promotions
- **Fallback Handling**: Database-only responses when RAG system is unavailable

### **Property Database Schema**

```json
{
  "_id": "ObjectId",
  "propertyName": "string",
  "propertyAddress": "string",
  "propertyCostRange": "string",
  "bedrooms": "number",
  "bathrooms": "number",
  "area": "string",
  "features": ["array"],
  "description": "string",
  "roomPhotoId": "string",
  "bathroomPhotoId": "string",
  "drawingRoomPhotoId": "string",
  "kitchenPhotoId": "string",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

## 📁 **Project Structure**

```
CribConcierge/
├── 📂 backend/                # Flask API server
│   ├── app_integrated.py      # Main application
│   ├── app_integrated_new.py  # Updated main application
│   ├── image_service.py       # Image handling service
│   ├── SYSTEM_PROMPT.py       # AI system prompts
│   ├── voice_assistant_api.py # Voice assistant backend
│   ├── requirements.txt       # Python dependencies
│   └── .env                   # Environment variables
├── 📂 frontend/              # React + TypeScript UI
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── tour/        # VR tour components
│   │   │   ├── voice/       # Voice assistant
│   │   │   └── ui/          # shadcn/ui components
│   │   ├── hooks/           # Custom React hooks
│   │   │   ├── useProperties.ts
│   │   │   └── useVoiceCommands.ts
│   │   ├── pages/           # Route components
│   │   │   ├── Home.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   └── AddlistingPage.tsx
│   │   └── types/           # TypeScript definitions
│   ├── package.json
│   └── vite.config.ts
└── README.md                # Project documentation
```

## 🌐 **API Endpoints**

### **Property Management**

```
POST /addListing             # Add new property listing
GET  /getListings            # Get all property listings
GET  /tour/:id              # Get property tour data
```

### **AI Chat Assistant**

```
POST /ask-it                 # Send questions to AI assistant
GET  /socket.io/*           # WebSocket connection for real-time chat
```

### **Image Service**

```
POST /upload                 # Upload property images
GET  /image/:id             # Retrieve images by ID
```

## 🎮 **Usage Guide**

### **Adding Properties**

1. Navigate to **Add Listing** page
2. Fill property details (name, address, price, etc.)
3. Upload room photos (Kitchen, Bedroom, Bathroom, Living Room)
4. Submit to create property with VR tour capability

### **Exploring VR Tours**

1. Click **"3D Tour"** button on any property card
2. Use **mouse/touch** to look around 360°
3. Click **room buttons** to navigate between spaces
4. Use **voice commands**: _"go to kitchen"_, _"describe this room"_
5. **Keyboard navigation**: WASD keys for movement

### **AI Chat Assistant**

1. Type questions in the chat interface
2. Ask about properties: _"Show me 3-bedroom houses"_
3. Get recommendations: _"What properties have VR tours?"_
4. Property details: _"Tell me about the latest listing"_

## 🚀 **Development Status**

### ✅ **Completed Features**

- ✅ Property listing and management system
- ✅ MongoDB integration for data storage
- ✅ A-Frame VR tour implementation
- ✅ AI chat assistant with Gemini Pro
- ✅ Voice commands for navigation
- ✅ Real-time chat with Socket.IO
- ✅ Modern UI with shadcn/ui
- ✅ Responsive design

### 🔄 **In Progress**

- 🔄 Enhanced voice navigation
- 🔄 Advanced VR tour features
- 🔄 User authentication
- 🔄 Property search and filtering

## 💡 **Key Value Propositions**

- **🌟 Immersive Experience**: 360° VR tours provide realistic property viewing
- **🧠 AI Intelligence**: Smart recommendations and conversational property search
- **🎤 Voice Interaction**: Hands-free property exploration and navigation
- **📱 Modern UX**: Responsive design with smooth animations and transitions
- **⚡ Performance**: Optimized image loading and efficient data management
- **🔗 Integration Ready**: RESTful APIs for easy third-party integrations

## 🛠 **Contributing**

1. **Fork** the repository
2. **Create** feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** changes: `git commit -m 'Add amazing feature'`
4. **Push** to branch: `git push origin feature/amazing-feature`
5. **Open** Pull Request

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
