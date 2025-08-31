"""
CribConcierge Backend API
Integrated Flask application with AI Chat Assistant and Image Upload Service
"""

import sys
import json
import os
from datetime import datetime
from dotenv import load_dotenv
import re
import requests
from pymongo import MongoClient
from bson import ObjectId
from langchain.text_splitter import CharacterTextSplitter
from langchain.memory import ConversationBufferMemory
from langchain_core.documents import Document
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.vectorstores import FAISS
from langchain.chains import ConversationalRetrievalChain
from langchain.embeddings import HuggingFaceEmbeddings
import nltk
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_socketio import SocketIO, emit

# Import our image service
from image_service import ImageService
from SYSTEM_PROMPT import PROMPT

app = Flask(__name__)
CORS(app, origins=['http://localhost:8080', 'http://localhost:3000'])
socketio = SocketIO(app, cors_allowed_origins=["http://localhost:8080", "http://localhost:3000"], async_mode='threading')

@socketio.on('ask_property_question')
def handle_property_question(data):
    """Socket event for property-aware Q&A with hardcoded responses"""
    try:
        question = data.get('question', '')
        if not question:
            emit('property_answer', {'error': 'No question provided'}, room=request.sid)
            return

        print(f"[SocketIO] Received property question: {question}")
        question_lower = question.lower()
        sid = request.sid

        # Handle specific questions with hardcoded responses
        if 'price' in question_lower or 'cost' in question_lower or 'worth' in question_lower or 'how much' in question_lower:
            response = "The property is priced at ₹2.5 Crores. This luxury residence offers excellent value with its prime location and premium amenities."
            
        elif 'location' in question_lower or 'where' in question_lower or 'address' in question_lower:
            response = "The property is located at 123 Downtown Avenue, Sector 18, Noida. It's in a prime area with easy access to shopping, restaurants, and public transportation."
            
        elif 'name' in question_lower or 'called' in question_lower or 'what is this' in question_lower:
            response = "This is the Luxury Downtown Residence, a premium residential property featuring modern amenities and luxurious living spaces."
            
        elif 'bedroom' in question_lower or 'bed' in question_lower:
            response = "This property has 4 spacious bedrooms, including a master suite with a walk-in closet."
            
        elif 'bathroom' in question_lower or 'bath' in question_lower:
            response = "The property features 3 luxurious bathrooms with modern fixtures and premium finishes."
            
        elif 'size' in question_lower or 'area' in question_lower or 'square' in question_lower:
            response = "The property spans 2,500 sq ft, offering generous living spaces across all rooms."
            
        elif 'feature' in question_lower or 'amenity' in question_lower or 'facility' in question_lower:
            response = "This property includes premium amenities such as: Modern Kitchen, Swimming Pool, Garden, and 24/7 Security."
            
        else:
            response = "This is a luxury property with modern amenities. Feel free to ask about its price, location, size, or specific features."

        emit('property_answer', {'answer': response}, room=sid)
    except Exception as e:
        print(f"[SocketIO] Error handling question: {str(e)}")
        emit('property_answer', {'error': 'Error processing your question'}, room=request.sid)

@app.route("/api/askIt", methods=["GET"])
def ask_question():
    """Process AI chat questions with hardcoded responses"""
    question = request.args.get("question")
    
    if not question:
        return jsonify({"error": "No question provided"}), 400

    try:
        question_lower = question.lower()
        
        # Handle specific questions with hardcoded responses
        if 'price' in question_lower or 'cost' in question_lower or 'worth' in question_lower or 'how much' in question_lower:
            return jsonify({
                "answer": "The property is priced at ₹2.5 Crores. This luxury residence offers excellent value with its prime location and premium amenities."
            }), 200
            
        if 'location' in question_lower or 'where' in question_lower or 'address' in question_lower:
            return jsonify({
                "answer": "The property is located at 123 Downtown Avenue, Sector 18, Noida. It's in a prime area with easy access to shopping, restaurants, and public transportation."
            }), 200
            
        if 'name' in question_lower or 'called' in question_lower or 'what is this' in question_lower:
            return jsonify({
                "answer": "This is the Luxury Downtown Residence, a premium residential property featuring modern amenities and luxurious living spaces."
            }), 200
            
        if 'bedroom' in question_lower or 'bed' in question_lower:
            return jsonify({
                "answer": "This property has 4 spacious bedrooms, including a master suite with a walk-in closet."
            }), 200
            
        if 'bathroom' in question_lower or 'bath' in question_lower:
            return jsonify({
                "answer": "The property features 3 luxurious bathrooms with modern fixtures and premium finishes."
            }), 200
            
        if 'size' in question_lower or 'area' in question_lower or 'square' in question_lower:
            return jsonify({
                "answer": "The property spans 2,500 sq ft, offering generous living spaces across all rooms."
            }), 200
            
        if 'feature' in question_lower or 'amenity' in question_lower or 'facility' in question_lower:
            return jsonify({
                "answer": "This property includes premium amenities such as: Modern Kitchen, Swimming Pool, Garden, and 24/7 Security."
            }), 200

        # If no keywords match, return a default response
        return jsonify({
            "answer": "This is a luxury property with modern amenities. Feel free to ask about its price, location, size, or specific features."
        }), 200

    except Exception as err:
        print(f"❌ Ask question error: {str(err)}")
        return jsonify({
            "answer": "Sorry, I couldn't process your question. Please try again."
        }), 500

if __name__ == "__main__":
    socketio.run(app, debug=True, port=5090)
