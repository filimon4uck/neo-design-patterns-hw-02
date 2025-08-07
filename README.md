# 📢 Design Patterns – Homework 02: SOLID Notification System

This is a homework project for the **Design Patterns** course.

## ✨ Description

The project implements a **notification system** refactored according to the **SOLID principles**.  
The system allows sending messages via multiple channels (Email, SMS, Push) in a flexible and extendable way.

### Implemented interfaces:

- `ILogger` – logging abstraction
- `INotificationChannel` – abstraction for a single message-sending channel
- `INotificationService` – abstraction for managing and sending notifications

### Implemented classes:

- `User` – represents a notification recipient with email, phone, and device token
- `Logger` – logs messages to the console (implements `ILogger`)
- `EmailNotification` – sends messages via Email (implements `INotificationChannel`)
- `SMSNotification` – sends messages via SMS (implements `INotificationChannel`)
- `PushNotification` – sends push notifications (implements `INotificationChannel`)
- `NotificationService` – manages multiple notification channels and sends messages to all of them (implements `INotificationService`)

## 🚀 How to Run

1. **Install dependencies**:
   ```bash
   npm install
2. **Run the application**:
   ```bash
   npm start
3. **Run directly**:
   ```bash
   npx ts-node src/main.ts
