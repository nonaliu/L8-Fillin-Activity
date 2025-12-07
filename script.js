document.addEventListener('DOMContentLoaded', () => {
    const blanks = document.querySelectorAll('.blank');
    const wordBankElement = document.getElementById('word-bank');
    const checkButton = document.getElementById('check-answers');
    const resetButton = document.getElementById('reset-activity');
    const feedbackElement = document.getElementById('feedback');

    // The words in the bank
    const wordBank = [
        'urge', 'strategies', 'visible', 'purchase', 'profitable', 'aimed', 
        'displayed', 'impulse', 'offers', 'customers', 'advantage', 
        'eventually', 'traps', 'aware', 'clever'
    ];

    // Shuffle the word bank for variation
    const shuffledWordBank = [...wordBank].sort(() => Math.random() - 0.5);

    let selectedBlank = null;

    // --- Core Functions ---

    function createWordBankList() {
        const list = document.createElement('div');
        list.classList.add('word-list');
        shuffledWordBank.forEach(word => {
            const item = document.createElement('span');
            item.classList.add('word-bank-item');
            item.textContent = word;
            item.setAttribute('data-word', word);
            item.addEventListener('click', () => fillBlank(item));
            list.appendChild(item);
        });
        wordBankElement.appendChild(list);
    }

    function fillBlank(wordItem) {
        if (selectedBlank) {
            // Check if the word is already used in a different blank
            const isWordUsed = Array.from(blanks).some(b => 
                b !== selectedBlank && b.textContent.toLowerCase() === wordItem.textContent.toLowerCase()
            );

            if (!isWordUsed) {
                // If there's an existing word in the blank, return it to the bank
                if (selectedBlank.textContent) {
                    returnWordToBank(selectedBlank.textContent);
                }

                // Fill the blank
                selectedBlank.textContent = wordItem.textContent;
                selectedBlank.classList.remove('active');
                
                // Remove the word from the bank view and hide it
                wordItem.style.display = 'none';
            }
        }
        selectedBlank = null;
        feedbackElement.textContent = ''; // Clear temporary instructions
    }

    function returnWordToBank(word) {
        const wordItem = document.querySelector(`.word-bank-item[data-word="${word.toLowerCase()}"]`);
        if (wordItem) {
            wordItem.style.display = ''; // Make it visible again
        }
    }

    // --- Event Handlers ---

    blanks.forEach(blank => {
        blank.addEventListener('click', function() {
            // If another blank was selected, deselect it
            if (selectedBlank && selectedBlank !== this) {
                selectedBlank.classList.remove('active');
            }

            // If this blank already has a word, return the word to the bank
            if (this.textContent) {
                returnWordToBank(this.textContent);
                this.textContent = ''; // Clear the blank
            }
            
            // Set the new selected blank
            selectedBlank = this;
            this.classList.add('active');
            feedbackElement.textContent = 'Select a word from the Word Bank below to fill this space.';
        });
    });

    checkButton.addEventListener('click', () => {
        let correctCount = 0;
        let totalBlanks = blanks.length;

        blanks.forEach(blank => {
            const correctAnswer = blank.getAttribute('data-answer').toLowerCase();
            const studentAnswer = blank.textContent.toLowerCase().trim();

            blank.classList.remove('correct', 'incorrect', 'active');
            selectedBlank = null;

            if (studentAnswer === correctAnswer) {
                blank.classList.add('correct');
                correctCount++;
            } else if (studentAnswer) {
                blank.classList.add('incorrect');
            }
        });

        feedbackElement.textContent = `You got ${correctCount} out of ${totalBlanks} correct!`;
    });

    resetButton.addEventListener('click', () => {
        blanks.forEach(blank => {
            // If the blank has a word, return it to the bank first
            if (blank.textContent) {
                returnWordToBank(blank.textContent);
            }
            blank.textContent = '';
            blank.classList.remove('correct', 'incorrect', 'active');
        });
        
        // Ensure all word bank items are visible (in case of a previous check)
        document.querySelectorAll('.word-bank-item').forEach(item => {
            item.style.display = '';
        });
        
        selectedBlank = null;
        feedbackElement.textContent = 'Activity reset. Click a blank to begin.';
    });

    // Initialize the Word Bank on load
    createWordBankList();
});