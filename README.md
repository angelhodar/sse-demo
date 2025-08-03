# Chat Room - Real-Time Chat Application

This real-time chat application uses Server-Sent Events (SSE) with support for multiple rooms using Redis as backend.

## Features

- **User Authentication**: Login system with localStorage persistence
- **Multiple Rooms**: Create and join different chat rooms
- **Real-Time Chat**: Instant messages using SSE
- **Message History**: Each room maintains its own message history
- **Intuitive Interface**: Modern and easy-to-use design
- **Popular Rooms**: Quick access to predefined rooms

## Page Structure

### `/` - Main Page (Login)
- Authentication form
- Automatic redirect to lobby if already logged in

### `/lobby` - Room Lobby
- Selection of existing rooms
- Creation of new rooms
- Predefined popular rooms
- User session management

### `/chat/[roomId]` - Chat Room
- Real-time chat
- Connected users list
- Message history
- Navigation between rooms

## User Flow

1. **Authentication** (`/`): User enters their username
2. **Lobby** (`/lobby`): Selects an existing room or creates a new one
3. **Chat** (`/chat/[roomId]`): Sends and receives messages in real-time
4. **Navigation**: Can change rooms or logout

## Endpoints

### SSE Connection
```
GET /api/sse?channel={roomId}
```
Connects to a specific room to receive real-time messages.

### Send Message
```
POST /api/webhook?channel={roomId}
Content-Type: application/json

{
  "username": "username",
  "message": "Hello world"
}
```
Sends a message to a specific room.

### SSE Connection (includes history)
```
GET /api/sse?channel={roomId}
```
Connects to a specific room and receives real-time messages, including the initial message history.

## Predefined Rooms

- `general`: General conversation room
- `help`: Help and support room
- `random`: Room for casual conversations
- `tech`: Technology room
- `gaming`: Gaming room

## Technologies

- **Frontend**: Next.js, React, TypeScript
- **Backend**: Next.js API Routes
- **Message Broker**: Redis
- **Styling**: Tailwind CSS
- **Persistence**: localStorage for user data
- **Routing**: Next.js App Router with dynamic pages
- **Server State**: TanStack React Query

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install React Query:
```bash
npm install @tanstack/react-query
```

3. Configure Redis (make sure Redis is running)

4. Run the project:
```bash
npm run dev
```

5. Open http://localhost:3000 in your browser

## Room Structure

Each room uses the following Redis patterns:
- **Publication channel**: `sse-channel-{roomId}`
- **History**: `sse-messages-history-{roomId}`
- **Connected users**: `room-users-{roomId}`

Messages include:
- `id`: Unique timestamp
- `channelId`: Room ID
- `username`: Name of the user who sent the message
- `message`: Message content
- `timestamp`: ISO timestamp

## Functionalities

### Authentication
- Session persistence in localStorage
- Simple login form
- Automatic redirect
- Logout option

### Room Management
- Create new rooms
- Join existing rooms
- Navigate between rooms
- Predefined popular rooms
- Friendly URLs with dynamic parameters

### Chat
- Real-time messages
- Message history
- Auto-scroll to new messages
- Connection status indicator
- Send with Enter key

### Interface
- Responsive design
- Loading and error states
- Visual connection indicators
- Intuitive navigation 