# ✊✋✌️ Rock Paper Scissors

A fun and interactive Rock Paper Scissors game built using **HTML**, **CSS**, and **JavaScript**. Play against the computer, track your wins, losses, and ties, and enjoy a clean gaming interface with visual feedback for every round.

## 🚀 Features

### Core Functionality

* ✊ Choose Rock
* ✋ Choose Paper
* ✌️ Choose Scissors
* 🤖 Random computer moves
* 🏆 Automatic winner determination
* 📊 Live score tracking
* 🔄 Reset game functionality
* 🎮 Interactive user interface

### Visual Features

* Modern gaming-inspired design
* Animated win, lose, and tie effects
* Large emoji-based game icons
* Real-time result display
* Responsive layout
* Stylish fonts using Google Fonts

---

## 📋 Prerequisites

To run this project, you only need:

* A modern web browser

  * Google Chrome
  * Mozilla Firefox
  * Microsoft Edge
  * Safari

No additional software or dependencies are required.

---

## 🛠️ Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/Rudra-Patel-766/Rock-Paper-Scissor.git
```

### 2. Navigate to Project Folder

```bash
cd Rock-Paper-Scissor
```

### 3. Open the Game

Simply open:

```text
RPS.html
```

in your web browser.

---

## 📂 Project Structure

```text
Rock-Paper-Scissor/
│
├── RPS.html          # Main HTML page
├── RPS.css           # Styling and animations
├── RPS.js            # Game logic
└── README.md         # Project documentation
```

---

## 🏗️ Architecture

### HTML (RPS.html)

Responsible for:

* Game layout
* Player controls
* Score display
* Result display
* Reset button

### CSS (RPS.css)

Responsible for:

* UI styling
* Layout design
* Responsive appearance
* Visual effects and animations

### JavaScript (RPS.js)

Responsible for:

* Player move handling
* Random computer move generation
* Winner determination logic
* Score updates
* Reset functionality

---

## 🎮 How to Play

### Game Rules

1. Rock beats Scissors
2. Scissors beats Paper
3. Paper beats Rock
4. Same choices result in a tie

### Steps

1. Click on Rock, Paper, or Scissors.
2. The computer randomly selects a move.
3. The result is displayed instantly.
4. Scores are updated automatically.
5. Continue playing or press **RESET** to start over.

---

## 🔄 Game Workflow

### Player Turn

* User selects a move.

### Computer Turn

* Computer generates a random move using:

```javascript
Math.random()
```

### Result Evaluation

The game compares both moves and determines:

* Win
* Loss
* Tie

### Score Update

The scoreboard updates:

```text
Wins: X
Losses: Y
Ties: Z
```

---

## 📊 Scoring System

The game keeps track of:

| Metric | Description                          |
| ------ | ------------------------------------ |
| Wins   | Number of rounds won by the player   |
| Losses | Number of rounds won by the computer |
| Ties   | Number of tied rounds                |

---

## 🎨 User Interface

### Main Components

* Game Title
* Move Selection Buttons
* Player Move Display
* Computer Move Display
* Result Message
* Scoreboard
* Reset Button

### Result Effects

* 🟢 Win Effect
* 🔴 Lose Effect
* 🟡 Tie Effect

---

## ⚙️ Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript (ES6)

### Design

* Google Fonts
* Responsive Layout
* Emoji-Based Icons

---

## 🚀 Future Enhancements

### Planned Features

* Local Storage for score persistence
* Sound effects
* Multiplayer mode
* Difficulty levels
* Best-of-three matches
* Game statistics dashboard
* Dark mode
* Mobile app version
* Online leaderboard

---

## 🧪 Testing

### Manual Testing Checklist

* Verify Rock selection
* Verify Paper selection
* Verify Scissors selection
* Verify score updates correctly
* Verify reset button functionality
* Verify tie conditions
* Verify win conditions
* Verify loss conditions

---

## 🤝 Contributing

1. Fork the repository

2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit changes

```bash
git commit -m "Add new feature"
```

4. Push to GitHub

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

## 👨‍💻 Author

**Rudra Patel**

GitHub: https://github.com/Rudra-Patel-766

---

## 📝 License

This project is developed for educational and learning purposes.