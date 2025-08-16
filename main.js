class RecipeCard {
    constructor() {
        this.currentStep = 0;
        this.totalSteps = 5;
        this.isIngredientsVisible = true;
        this.isCookingStarted = false;
        this.timer = null;
        this.timeRemaining = 1800; // 30 minutes in seconds
        
        this.initializeElements();
        this.bindEvents();
        this.updateDisplay();
    }

    initializeElements() {
        // Button elements
        this.ingredientsToggle = document.getElementById('ingredients-toggle');
        this.startCookingBtn = document.getElementById('start-cooking-btn');
        this.nextStepBtn = document.getElementById('next-step-btn');
        
        // Content elements
        this.ingredientsList = document.getElementById('ingredients-list');
        this.instructionsList = document.getElementById('instructions-list');
        this.progressSection = document.getElementById('progress-section');
        this.timerSection = document.getElementById('timer-section');
        
        // Display elements
        this.progressBar = document.getElementById('progress-bar');
        this.currentStepDisplay = document.getElementById('current-step');
        this.totalStepsDisplay = document.getElementById('total-steps');
        this.timerDisplay = document.getElementById('timer-display');
        this.timerMessage = document.getElementById('timer-message');
        
        // Get all instruction steps
        this.instructionSteps = document.querySelectorAll('.instruction-step');
    }

    bindEvents() {
        this.ingredientsToggle.addEventListener('click', () => this.toggleIngredients());
        this.startCookingBtn.addEventListener('click', () => this.startCooking());
        this.nextStepBtn.addEventListener('click', () => this.nextStep());
    }

    updateDisplay() {
        // Update step display
        this.currentStepDisplay.textContent = this.currentStep;
        this.totalStepsDisplay.textContent = this.totalSteps;
        
        // Update progress bar
        const progress = (this.currentStep / this.totalSteps) * 100;
        this.progressBar.style.width = `${progress}%`;
        
        // Update timer display
        this.updateTimerDisplay();
    }

    toggleIngredients() {
        this.isIngredientsVisible = !this.isIngredientsVisible;
        
        if (this.isIngredientsVisible) {
            this.ingredientsList.classList.remove('hidden');
            this.ingredientsToggle.textContent = 'Hide Ingredients';
        } else {
            this.ingredientsList.classList.add('hidden');
            this.ingredientsToggle.textContent = 'Show Ingredients';
        }
    }

    startCooking() {
        if (this.isCookingStarted) return;
        
        this.isCookingStarted = true;
        this.currentStep = 1;
        
        // Show progress and timer sections with animation
        this.progressSection.classList.add('active');
        this.timerSection.classList.add('active');
        
        // Update button states
        this.startCookingBtn.textContent = 'Cooking in Progress...';
        this.startCookingBtn.disabled = true;
        this.nextStepBtn.disabled = false;
        
        // Highlight first step
        this.highlightCurrentStep();
        
        // Start countdown timer
        this.startTimer();
        
        // Update display
        this.updateDisplay();
    }

    nextStep() {
        if (this.currentStep >= this.totalSteps) return;
        
        // Mark current step as completed
        this.markStepCompleted(this.currentStep);
        
        // Move to next step
        this.currentStep++;
        
        if (this.currentStep <= this.totalSteps) {
            this.highlightCurrentStep();
        }
        
        // Check if all steps completed
        if (this.currentStep >= this.totalSteps) {
            this.completeCooking();
        }
        
        this.updateDisplay();
    }

    highlightCurrentStep() {
        // Remove active class from all steps
        this.instructionSteps.forEach(step => {
            step.classList.remove('active');
        });
        
        // Add active class to current step
        if (this.currentStep <= this.totalSteps) {
            const currentStepElement = document.querySelector(`[data-step="${this.currentStep}"]`);
            if (currentStepElement) {
                currentStepElement.classList.add('active');
                
                // Scroll to current step
                currentStepElement.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
            }
        }
    }

    markStepCompleted(stepNumber) {
        const stepElement = document.querySelector(`[data-step="${stepNumber}"]`);
        if (stepElement) {
            stepElement.classList.remove('active');
            stepElement.classList.add('completed');
        }
    }

    completeCooking() {
        this.nextStepBtn.disabled = true;
        this.nextStepBtn.textContent = 'All Steps Complete!';
        
        // Show completion message after a brief delay
        setTimeout(() => {
            if (this.timer) {
                this.timerMessage.textContent = "🎉 Congratulations! Your Chocolate Cake is ready to enjoy!";
                this.timerMessage.style.animation = 'pulse 1s ease-in-out infinite';
            }
        }, 500);
    }

    startTimer() {
        this.timer = setInterval(() => {
            this.timeRemaining--;
            
            if (this.timeRemaining <= 0) {
                this.timeRemaining = 0;
                this.completeTimer();
            }
            
            this.updateTimerDisplay();
        }, 1000);
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.timeRemaining / 60);
        const seconds = this.timeRemaining % 60;
        const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        this.timerDisplay.textContent = timeString;
        
        // Change color based on time remaining
        if (this.timeRemaining <= 300) { // Last 5 minutes
            this.timerDisplay.style.color = '#ff4444';
        } else if (this.timeRemaining <= 600) { // Last 10 minutes
            this.timerDisplay.style.color = '#ff8800';
        } else {
            this.timerDisplay.style.color = '#d2691e';
        }
    }

    completeTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        
        this.timerMessage.textContent = "⏰ Time's up—prepare to enjoy your Chocolate Cake!";
        this.timerMessage.style.animation = 'pulse 1s ease-in-out infinite';
        this.timerDisplay.style.color = '#228b22';
    }
}

// ===== INITIALIZE THE APP =====
document.addEventListener('DOMContentLoaded', () => {
    const recipeCard = new RecipeCard();
    
    // Add some interactive enhancements
    document.querySelectorAll('.ingredient-item').forEach((item, index) => {
        item.addEventListener('click', function() {
            this.style.textDecoration = this.style.textDecoration === 'line-through' ? '' : 'line-through';
            this.style.opacity = this.style.opacity === '0.6' ? '1' : '0.6';
        });
    });
    
    // Smooth scroll for recipe card hover effect
    const recipeCard_elem = document.querySelector('.recipe-card');
    recipeCard_elem.addEventListener('mouseenter', () => {
        recipeCard_elem.style.transform = 'translateY(-5px)';
    });
    
    recipeCard_elem.addEventListener('mouseleave', () => {
        recipeCard_elem.style.transform = 'translateY(0)';
    });
});