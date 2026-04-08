# ToneFilter (Test Project)

## Overview

ToneFilter is an experimental AI-powered communication tool designed to adapt the tone of written messages without changing their meaning.

The goal of this project is to explore how AI can be used to improve everyday communication by automatically translating messages into tones that are more comfortable and effective for different people.

This is an early-stage test project with a long-term vision of integrating directly into email platforms and messaging systems.

---

## Core Idea

People communicate differently.

- Some are direct  
- Some are formal  
- Some are soft and empathetic  

Misalignment in tone is one of the biggest sources of friction in communication, especially in professional environments.

ToneFilter solves this by:

- Keeping the exact meaning of a message  
- Changing only how it is expressed  
- Adapting communication to match the recipient’s preference  

---

## Key Features

### Incoming Message Filtering

- Paste a message you received  
- Convert it into a tone that feels comfortable to you  

Useful for:

- Blunt emails  
- Overly formal communication  
- Misinterpreted intent  

---

### Outgoing Message Adaptation

- Write a message in your natural style  
- Adapt it to match the recipient’s communication preference  

Helps you:

- Sound more professional  
- Be more concise  
- Avoid coming across too harsh or too soft  

---

### Personality Profiles

Predefined communication styles:

- Gentle and Kind  
- Professional  
- Direct and Bold  
- Playful and Casual  
- Analytical  

---

### Contact-Based Preferences

- Save contacts with preferred communication styles  
- Add notes for context  
- Quickly apply tone adjustments per person  

---

### History Tracking

- View recent tone transformations  
- Compare original and adapted messages  

---

### Local Storage

- Contacts and preferences are stored locally in the browser  
- No backend required for user data  

---

## Tech Stack

- Frontend: React (Hooks-based)  
- State Management: useState, useEffect  
- Storage: Browser local storage (via window.storage)  
- AI Integration: Groq API (OpenAI-compatible endpoint)  
- Model: llama-3.3-70b-versatile  

---

## How It Works

ToneFilter uses structured prompts to ensure:

- No information is added or removed  
- Only tone and delivery are changed  
- Context and intent remain intact  

### Prompt Strategy

The AI is instructed to:

"Rewrite messages preserving all original meaning, facts, context, and intent. Never add or remove information. Only change how it is said, never what is said."

---

## Setup

### 1. Get a Groq API Key

- Go to https://console.groq.com  
- Sign up (free, no credit card required)  
- Create an API key  

---

### 2. Run the App

```bash
npm install
npm run dev
````

---

### 3. Enter Your API Key

* On first launch, you will be prompted to enter your Groq API key
* The key is stored locally in your browser

---

## Project Purpose

This project explores a broader idea:

Communication should adapt automatically to the person you are talking to.

---

## Long-Term Vision

### Email Integration

* Gmail and Outlook plugins
* Automatic tone adaptation when composing emails
* Incoming email tone normalization

---

### Real-Time Communication Layer

* Slack and Teams integration
* Live message filtering
* Context-aware tone adjustment

---

### Smart Communication Profiles

* Learn user preferences over time
* Detect tone mismatches automatically
* Suggest improvements before sending

---

## Why This Matters

Most collaboration issues are caused by:

* Misinterpreted tone
* Emotional friction
* Poor communication alignment

ToneFilter aims to remove that friction without requiring effort from the user.

---

## Current Limitations

* Requires manual copy and paste
* Relies on prompt accuracy for tone preservation
* No backend or cross-device syncing
* Dependent on external AI API latency

---

## Future Improvements

* Email client integration
* Browser extension
* Real-time message rewriting
* Improved personality modeling
* Automatic tone detection
* Team-level communication settings

---

## Final Note

This is a prototype built to test a simple idea:

What if communication worked without you having to think about it.

If successful, this approach could remove a major source of friction from both personal and professional interactions.

