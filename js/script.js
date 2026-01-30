// Avecenna Project JavaScript

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
}

// Welcome Message
function welcomeMessage() {
    const userName = localStorage.getItem('avecennaUserName');
    
    if (!userName) {
        setTimeout(() => {
            const userResponse = prompt("Welcome to Avecenna Project! What's your name?");
            let finalName = "Guest";
            
            if (userResponse && userResponse.trim() !== "") {
                finalName = userResponse.trim();
            }
            
            localStorage.setItem('avecennaUserName', finalName);
            updateWelcomeMessage(finalName);
        }, 1000);
    } else {
        updateWelcomeMessage(userName);
    }
}

function updateWelcomeMessage(name) {
    const welcomeElement = document.getElementById('welcome-speech');
    if (welcomeElement) {
        const currentHour = new Date().getHours();
        let greeting = 'Hello';
        
        if (currentHour < 12) greeting = 'Good Morning';
        else if (currentHour < 18) greeting = 'Good Afternoon';
        else greeting = 'Good Evening';
        
        welcomeElement.textContent = `${greeting}, ${name}! Welcome to Avecenna Project`;
    }
}

// Message Form Handling
const messageForm = document.getElementById('messageForm');
const messagesContainer = document.getElementById('messagesContainer');
const totalMessagesElement = document.getElementById('totalMessages');
const clearFormBtn = document.getElementById('clearForm');
const clearAllMessagesBtn = document.getElementById('clearAllMessages');

let messages = JSON.parse(localStorage.getItem('avecennaMessages')) || [];

// Initialize messages display
displayMessages();
updateMessageCount();

if (messageForm) {
    messageForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        clearErrors();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        let isValid = true;
        
        // Name validation
        if (!name) {
            showError('nameError', 'Please enter your name');
            isValid = false;
        } else if (name.length < 2) {
            showError('nameError', 'Name must be at least 2 characters');
            isValid = false;
        }
        
        // Email validation
        if (!email) {
            showError('emailError', 'Please enter your email');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('emailError', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Message validation
        if (!message) {
            showError('messageError', 'Please enter your message');
            isValid = false;
        } else if (message.length < 10) {
            showError('messageError', 'Message must be at least 10 characters');
            isValid = false;
        }
        
        if (isValid) {
            const newMessage = {
                id: Date.now(),
                name: escapeHTML(name),
                email: escapeHTML(email),
                message: escapeHTML(message),
                timestamp: new Date().toLocaleString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                })
            };
            
            messages.unshift(newMessage);
            localStorage.setItem('avecennaMessages', JSON.stringify(messages));
            
            displayMessages();
            updateMessageCount();
            messageForm.reset();
            showSuccessNotification('Message sent successfully!');
        }
    });
}

if (clearFormBtn) {
    clearFormBtn.addEventListener('click', function() {
        messageForm.reset();
        clearErrors();
    });
}

if (clearAllMessagesBtn) {
    clearAllMessagesBtn.addEventListener('click', function() {
        if (messages.length > 0 && confirm('Are you sure you want to delete all messages?')) {
            messages = [];
            localStorage.setItem('avecennaMessages', JSON.stringify(messages));
            displayMessages();
            updateMessageCount();
            showSuccessNotification('All messages cleared');
        }
    });
}

// Helper Functions
function displayMessages() {
    if (!messagesContainer) return;
    
    if (messages.length === 0) {
        messagesContainer.innerHTML = `
            <div class="empty-messages">
                <i class="fas fa-comments"></i>
                <p>No messages yet. Be the first to reach out!</p>
            </div>
        `;
        return;
    }
    
    let messagesHTML = '';
    
    messages.forEach(msg => {
        messagesHTML += `
            <div class="message-item">
                <div class="message-meta">
                    <span class="message-sender">${msg.name}</span>
                    <span class="message-time">${msg.timestamp}</span>
                </div>
                <div class="message-content">${msg.message}</div>
            </div>
        `;
    });
    
    messagesContainer.innerHTML = messagesHTML;
}

function updateMessageCount() {
    if (totalMessagesElement) {
        totalMessagesElement.textContent = messages.length;
    }
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        
        const inputElement = document.getElementById(elementId.replace('Error', ''));
        if (inputElement) {
            inputElement.style.borderColor = '#ff6584';
        }
    }
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
        element.style.display = 'none';
    });
    
    const inputs = document.querySelectorAll('#messageForm input, #messageForm textarea');
    inputs.forEach(input => {
        input.style.borderColor = '#e9ecef';
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function escapeHTML(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showSuccessNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification success';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        }
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    welcomeMessage();
});
