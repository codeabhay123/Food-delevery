// Combined Popular Items Carousel and Request Dish Modal JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // ===========================================
    // CAROUSEL FUNCTIONALITY
    // ===========================================
    
    const carouselTrack = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('prvBtn');
    const nextBtn = document.getElementById('nextBtn');
    const productCards = document.querySelectorAll('.product-card');
    
    let currentIndex = 0;
    const cardWidth = 277; // Card width
    const gap = 40; // Gap between cards
    const totalCardWidth = cardWidth + gap;
    const maxIndex = productCards.length - 3; // Show 3 cards at a time
    
    // Initialize carousel
    updateCarousel();
    updateActiveCard();
    
    // Next button click handler
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
                updateActiveCard();
            }
        });
    }
    
    // Previous button click handler
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
                updateActiveCard();
            }
        });
    }
    
    // Update carousel position
    function updateCarousel() {
        if (carouselTrack) {
            const translateX = -currentIndex * totalCardWidth;
            carouselTrack.style.transform = `translateX(${translateX}px)`;
            
            // Update button states
            if (prevBtn) {
                prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
                prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
            }
            if (nextBtn) {
                nextBtn.style.opacity = currentIndex === maxIndex ? '0.5' : '1';
                nextBtn.style.pointerEvents = currentIndex === maxIndex ? 'none' : 'auto';
            }
        }
    }
    
    // Update active card (middle card gets special styling)
    function updateActiveCard() {
        productCards.forEach((card, index) => {
            card.classList.remove('active');
            if (index === currentIndex + 1) { // Middle card (index 1 of visible 3)
                card.classList.add('active');
            }
        });
    }
    
    // ===========================================
    // ADD / REMOVE ITEM COUNTER
    // ===========================================
    
    const addButtons = document.querySelectorAll('.popular-items-container .add-btn');
    
    addButtons.forEach((btn) => {
        let count = 0;
        
        // Create counter container ONCE per button
        const counterContainer = document.createElement('div');
        counterContainer.className = 'counter-container';
        counterContainer.style.display = 'none';
        counterContainer.innerHTML = `
            <button class="minus-btn">-</button>
            <span class="item-count">0</span>
            <button class="plus-btn">+</button>
        `;
        btn.parentNode.insertBefore(counterContainer, btn.nextSibling);
        
        const minusBtn = counterContainer.querySelector('.minus-btn');
        const plusBtn = counterContainer.querySelector('.plus-btn');
        const countDisplay = counterContainer.querySelector('.item-count');
        
        // Add button click handler
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            if (count === 0) {
                count = 1;
            }
            updateDisplay();
        });
        
        // Plus button click handler
        plusBtn.addEventListener('click', function(e) {
            e.preventDefault();
            count++;
            updateDisplay();
        });
        
        // Minus button click handler
        minusBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (count > 0) {
                count--;
            }
            updateDisplay();
        });
        
        // Update display based on count
        function updateDisplay() {
            countDisplay.textContent = count;
            
            if (count === 0) {
                btn.style.display = 'flex';
                counterContainer.style.display = 'none';
            } else {
                btn.style.display = 'none';
                counterContainer.style.display = 'flex';
            }
        }
    });
    
    // ===========================================
    // CARD HOVER EFFECTS
    // ===========================================
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(-10px)';
                this.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.15)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            }
        });
    });
    
    // ===========================================
    // MODAL FUNCTIONALITY
    // ===========================================
    
    const modal = document.getElementById('requestDishModal');
    const requestDishBtn = document.querySelector('.request-dish-btn');
    const closeBtn = document.getElementById('closeModalBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const submitBtn = document.getElementById('submitBtn');
    const form = document.getElementById('requestDishForm');
    
    const servingsInput = document.getElementById('servings');
    const servingsMinusBtn = document.getElementById('servingsMinus');
    const servingsPlusBtn = document.getElementById('servingsPlus');
    const spiceSlider = document.getElementById('spiceLevel');
    
    // Open modal
    if (requestDishBtn) {
        requestDishBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    }
    
    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            setTimeout(() => resetForm(), 300);
        }
    }
    
    function openModal() {
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            setTimeout(() => {
                const dishNameInput = document.getElementById('dishName');
                if (dishNameInput) dishNameInput.focus();
            }, 300);
        }
    }
    
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal();
        });
    }
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            closeModal();
        });
    }
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) closeModal();
        });
    }
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Servings quantity controls
    if (servingsMinusBtn) {
        servingsMinusBtn.addEventListener('click', function() {
            if (servingsInput) {
                let currentValue = parseInt(servingsInput.value);
                if (currentValue > 1) servingsInput.value = currentValue - 1;
            }
        });
    }
    if (servingsPlusBtn) {
        servingsPlusBtn.addEventListener('click', function() {
            if (servingsInput) {
                let currentValue = parseInt(servingsInput.value);
                if (currentValue < 10) servingsInput.value = currentValue + 1;
            }
        });
    }
    
    // Spice level slider
    if (spiceSlider) {
        spiceSlider.addEventListener('input', function() {
            const value = parseInt(this.value);
            const labels = document.querySelectorAll('.spice-labels span');
            
            labels.forEach(label => {
                label.style.fontWeight = 'normal';
                label.style.color = '#6c757d';
            });
            
            if (value <= 2) {
                if (labels[0]) {
                    labels[0].style.fontWeight = 'bold';
                    labels[0].style.color = '#1ac073';
                }
            } else if (value <= 3) {
                if (labels[1]) {
                    labels[1].style.fontWeight = 'bold';
                    labels[1].style.color = '#1ac073';
                }
            } else {
                if (labels[2]) {
                    labels[2].style.fontWeight = 'bold';
                    labels[2].style.color = '#1ac073';
                }
            }
        });
    }
    
    // Reset form
    function resetForm() {
        if (form) form.reset();
        if (servingsInput) servingsInput.value = 1;
        if (spiceSlider) spiceSlider.value = 3;
        
        const labels = document.querySelectorAll('.spice-labels span');
        labels.forEach(label => {
            label.style.fontWeight = 'normal';
            label.style.color = '#6c757d';
        });
        if (labels[1]) {
            labels[1].style.fontWeight = 'bold';
            labels[1].style.color = '#1ac073';
        }
    }
    
    // Auto-resize textareas
    const textareas = document.querySelectorAll('.form-textarea');
    textareas.forEach(textarea => {
        textarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });
    });
    
    // Form focus feedback
    const allFormElements = document.querySelectorAll('.form-input, .form-select, .form-textarea');
    allFormElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        element.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
    
    if (spiceSlider) spiceSlider.dispatchEvent(new Event('input'));
});





    
    
    // Handle form submission (unchanged)
    const form = document.querySelector('.contact-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
       
        // Get form data
        const formData = new FormData(form);
        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const message = form.querySelector('textarea').value;
        
        // Simple validation
        if (name && email && message) {
            alert('Thank you for your message! We will contact you within 48 hours.');
            form.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });



document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('foodVideo');
    const playButton = document.getElementById('playButton');
    const videoContainer = document.querySelector('.video-container');

    // Function to toggle play/pause
    function toggleVideo() {
        if (video.paused) {
            video.play();
            playButton.classList.add('hidden');
        } else {
            video.pause();
            playButton.classList.remove('hidden');
        }
    }

    // Event listeners
    playButton.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleVideo();
    });

    videoContainer.addEventListener('click', function() {
        toggleVideo();
    });

    // Show play button when video is paused
    video.addEventListener('pause', function() {
        playButton.classList.remove('hidden');
    });

    // Hide play button when video is playing
    video.addEventListener('play', function() {
        playButton.classList.add('hidden');
    });

    // Handle video end
    video.addEventListener('ended', function() {
        playButton.classList.remove('hidden');
        video.currentTime = 0; // Reset to beginning
    });

    // Optional: Handle loading states
    video.addEventListener('loadstart', function() {
        console.log('Video loading started');
    });

    video.addEventListener('canplay', function() {
        console.log('Video can start playing');
    });

    video.addEventListener('error', function() {
        console.log('Video error occurred');
        // You could show an error message or fallback image here
    });
});


