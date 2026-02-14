document.addEventListener('DOMContentLoaded', () => {

    // ========================================== //
    // 🌟 EDIT YOUR QUESTIONS HERE 🌟 //
    // ========================================== //
    const questions = [
        {
            question: "Which block would you use to start a script when the green flag is clicked?",
            options: [
                "When space key pressed",
                "When green flag clicked",
                "Forever",
                "Move 10 steps"
            ],
            correctIndex: 1 // The index of the correct answer (0, 1, 2, or 3)
        },
        {
            question: "What is a variable in Scratch used for?",
            options: [
                "To change the background color",
                "To store a value that can change",
                "To move the sprite",
                "To play a sound"
            ],
            correctIndex: 1
        },
        {
            question: "Which category does the 'Move 10 steps' block belong to?",
            options: [
                "Looks",
                "Sound",
                "Motion",
                "Events"
            ],
            correctIndex: 2
        },
        {
            question: "What does the 'Forever' block do?",
            options: [
                "Runs the code inside it once",
                "Repeats the code inside it endlessly",
                "Stops all scripts",
                "Waits for 1 second"
            ],
            correctIndex: 1
        },
        {
            question: "How do you make a sprite say 'Hello!' for 2 seconds?",
            options: [
                "Use 'Say Hello! for 2 seconds' block",
                "Use 'Think Hmmm' block",
                "Use 'Ask What's your name?' block",
                "Use 'Play sound Meow' block"
            ],
            correctIndex: 0
        }
    ];
    // ========================================== //
    // 🌟 END OF QUESTIONS CONFIGURATION 🌟 //
    // ========================================== //

    let currentQuestionIndex = 0;
    let score = 0; // Track score
    const feedbackDelay = 2000; // 2 seconds

    // DOM Elements
    const gameContainer = document.getElementById('game-container');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const questionCount = document.getElementById('question-count');
    const progressFill = document.getElementById('progress-fill');

    const feedbackOverlay = document.getElementById('feedback-overlay');
    const feedbackImage = document.getElementById('feedback-image');
    const feedbackText = document.getElementById('feedback-text');

    const finalScreen = document.getElementById('final-screen');

    const soundCorrect = document.getElementById('sound-correct');
    const soundWrong = document.getElementById('sound-wrong');

    // Asset Paths
    const assets = {
        happyImage: './images/happy.jpeg',
        angerImage: './images/anger.jpeg'
    };

    function initGame() {
        currentQuestionIndex = 0;
        score = 0; // Reset score
        finalScreen.classList.add('hidden');
        gameContainer.style.display = 'block';
        loadQuestion();
    }

    function loadQuestion() {
        if (currentQuestionIndex >= questions.length) {
            endGame();
            return;
        }

        const currentQ = questions[currentQuestionIndex];

        // Update UI
        questionText.textContent = currentQ.question;
        questionCount.textContent = `Question ${currentQuestionIndex + 1}/${questions.length}`;
        const progress = ((currentQuestionIndex) / questions.length) * 100;
        progressFill.style.width = `${progress}%`;

        // Clear previous options
        optionsContainer.innerHTML = '';

        // Create option buttons
        currentQ.options.forEach((option, index) => {
            const btn = document.createElement('button');
            btn.classList.add('option-btn');
            btn.textContent = option;
            btn.addEventListener('click', () => handleAnswer(index, currentQ.correctIndex));
            optionsContainer.appendChild(btn);
        });
    }

    function handleAnswer(selectedIndex, correctIndex) {
        // Disable all buttons
        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach(btn => btn.classList.add('disabled'));

        const isCorrect = selectedIndex === correctIndex;

        showFeedback(isCorrect);
    }

    function showFeedback(isCorrect) {
        // Set content based on result
        if (isCorrect) {
            score++; // Increment score
            feedbackImage.src = assets.happyImage;
            feedbackText.textContent = "Correct!";
            feedbackText.style.color = "#4caf50";
            playSound(soundCorrect);
        } else {
            feedbackImage.src = assets.angerImage;
            feedbackText.textContent = "Oops!";
            feedbackText.style.color = "#f44336";
            playSound(soundWrong);
        }

        // Show overlay
        feedbackOverlay.classList.add('active');

        // Wait and move to next question
        setTimeout(() => {
            feedbackOverlay.classList.remove('active');
            currentQuestionIndex++;
            loadQuestion();
        }, feedbackDelay);
    }

    function playSound(audioElement) {
        // Reset and play sound
        audioElement.currentTime = 0;
        audioElement.play().catch(e => console.log("Audio play failed:", e));
    }

    function endGame() {
        gameContainer.style.display = 'none';
        finalScreen.classList.remove('hidden');

        // Update final score text
        const scoreText = document.getElementById('final-score-text');
        scoreText.textContent = `You scored ${score} out of ${questions.length}`;
        scoreText.style.fontSize = "1.5rem";
        scoreText.style.fontWeight = "bold";
        scoreText.style.color = "#333";
        scoreText.style.marginTop = "10px";
    }

    // Start the game
    initGame();
});
