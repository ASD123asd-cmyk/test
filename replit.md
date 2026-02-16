# AutoTubeX

## Overview

AutoTubeX is a comprehensive AI-powered application designed to streamline the YouTube content creation workflow. It enables users to generate, manage, and optimize content from niche selection to final video production. The project's vision is to provide a complete, intelligent ecosystem for content creators, enhancing efficiency and content quality.

Key capabilities include:
- Niche selection and idea generation
- SEO optimization and script writing
- AI-driven thumbnail and voice generation
- Automated video montage creation
- Project management and optional cross-device synchronization via Supabase.

## User Preferences

- Default language: English
- Dark mode: Based on system preference
- Data persistence: localStorage

## System Architecture

AutoTubeX is built with a client-server architecture. The frontend uses React 18+ with TypeScript and Tailwind CSS, providing a responsive and modern user interface. The backend is an Express.js server responsible for API routing, data storage, and integrating with various services.

Core architectural decisions and features include:
- **UI/UX**: Multi-language support (Arabic/English, including RTL for Arabic), Dark/Light theme toggle, and a 10-step content creation workflow presented through distinct stages.
- **AI Integration**: A flexible AI service layer supports multiple providers, including Google Gemini AI, DeepSeek R1 via OpenRouter, and custom OpenAI-compatible APIs (e.g., Ollama, LM Studio). Users can configure and switch between these providers.
- **Content Generation**:
    - **Idea & Scripting**: AI generates content ideas, SEO optimizations (titles, descriptions, keywords), and scripts based on user input and custom instructions.
    - **Thumbnail Generation**: An advanced `thumbnailStrategyEngine` uses 8 independent modules (Niche Classification, Audience Type Detection, Emotional Trigger Selection, Visual Composition Selector, Text Strategy Engine, Color & Contrast Engine, Branding Consistency Layer, CTR-Based Optimization Logic) to generate contextually relevant thumbnail prompts. It allows for custom instructions and competition level adjustments.
    - **Voice Generation**: Supports Microsoft Edge TTS (free), ElevenLabs (professional), and Gemini 2.5 Flash TTS for high-quality voiceovers with customizable options.
- **Media Management**: Integration with Pexels API for stock photos and videos used in content creation.
- **Video Production**: An "Auto Montage" feature automatically combines scenes and generated voiceovers into complete videos using FFmpeg. It supports various transitions and video dimensions (YouTube, Shorts, Instagram, TikTok). A "Quick Video" feature allows one-click video generation from a single idea.
- **Project Management**: Users can save and manage multiple projects, with data stored locally in `localStorage` or persistently in a PostgreSQL database via Supabase for authenticated users.
- **Authentication**: Optional Supabase integration provides user authentication, cross-device syncing of API keys, settings, and projects, and gracefully degrades if Supabase is not configured.
- **Storage**: Backend data storage for projects and user settings utilizes PostgreSQL (with Drizzle ORM) when Supabase is enabled, otherwise, `localStorage` is used on the client-side.

## External Dependencies

- **AI Providers**:
    - Google Gemini AI (`@google/genai`)
    - DeepSeek R1 (via OpenRouter API)
    - Custom OpenAI-compatible APIs (e.g., Ollama, LM Studio)
- **Media**: Pexels API
- **Voice Generation**:
    - Microsoft Edge TTS (built-in browser feature)
    - ElevenLabs API
    - Gemini TTS API
- **Database & Authentication**: Supabase (for PostgreSQL database and authentication services)
- **Video Processing**: FFmpeg (system requirement for video generation, integrated via `fluent-ffmpeg` npm package)