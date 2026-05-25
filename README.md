# 🐳 Dockerfile Learning App

## What This App Does

This app teaches you Dockerfile instructions in the simplest way possible. You click on a lesson, read a friendly explanation, see real-life examples, and take a fun quiz.

No confusing words. No experience needed. Just click and learn!

You will learn 18 Dockerfile instructions: ADD, ARG, CMD, COPY, ENTRYPOINT, ENV, EXPOSE, FROM, HEALTHCHECK, LABEL, MAINTAINER, ONBUILD, RUN, SHELL, STOPSIGNAL, USER, VOLUME, WORKDIR.

---

## What You Need Before Starting

You need **Docker Desktop** installed on your computer. It's a free program.

### How to Install Docker Desktop

**Windows:**
1. Go to https://www.docker.com/products/docker-desktop
2. Click "Download for Windows"
3. Open the downloaded file
4. Click Next, Next, Finish
5. Restart your computer
6. Docker Desktop opens automatically (whale icon near the clock)

**Mac:**
1. Go to https://www.docker.com/products/docker-desktop
2. Click "Download for Mac"
3. Open the downloaded file
4. Drag Docker to the Applications folder
5. Open Docker from Applications

### Check if Docker is Working

Open your terminal and type:

docker --version


If you see a version number like `Docker version 24.0.0`, you are ready!

---

## How to Run the App

1. Open your terminal (Command Prompt on Windows, Terminal on Mac)
2. Go to the project folder:
cd docker-learning-app

3. Type this command and press Enter:
docker compose up --build

4. Wait for the text to stop scrolling. You will see this when ready:
✓ Ready


---

## How to Open the App

Open your web browser (Chrome, Firefox, Edge) and type this in the address bar:
http://localhost:3000


Press Enter. The app opens!

---

## How to Stop the App

Go to the terminal where the app is running. Press:
Ctrl + C


Hold the Ctrl key and press C. The app stops.

---

## If Something Goes Wrong

**"Port 3000 is already in use"**
Close other programs that might use port 3000, or restart your computer.

**App does not open in browser**
Make sure Docker Desktop is running (whale icon near the clock).

**"Cannot connect to Docker"**
Open Docker Desktop and wait for the whale icon to stop moving.

---

## What is in This App

- 18 lessons with simple words
- Real-life examples for each lesson
- Fun quizzes to test yourself
- Progress bar to see how much you learned
- Next and Previous buttons for easy moving
- Dark mode for night time learning
- Works on your phone too

---

## Need Help?
- Make sure Docker Desktop is running
- Wait for the terminal to say "Ready"
- Try http://localhost:3000 in your browser