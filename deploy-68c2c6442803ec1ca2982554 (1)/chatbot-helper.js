// Floating Chatbot Helper
class ChatbotHelper {
    constructor() {
        this.isOpen = false;
        this.isMinimized = false;
        this.messages = [];
        this.init();
    }

    init() {
        this.createFloatingButton();
        this.createChatModal();
        this.bindEvents();
        this.addWelcomeMessage();
    }

    createFloatingButton() {
        // Create floating button
        this.floatingBtn = document.createElement('div');
        this.floatingBtn.className = 'chatbot-floating-btn';
        this.floatingBtn.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.17L4 17.17V4H20V16Z" fill="currentColor"/>
                <path d="M7 9H17V11H7V9ZM7 12H15V14H7V12Z" fill="currentColor"/>
            </svg>
            <span class="chatbot-btn-text">Help</span>
        `;
        document.body.appendChild(this.floatingBtn);
    }

    createChatModal() {
        // Create modal container
        this.modal = document.createElement('div');
        this.modal.className = 'chatbot-modal';
        this.modal.innerHTML = `
            <div class="chatbot-modal-content">
                <div class="chatbot-header">
                    <div class="chatbot-header-info">
                        <div class="chatbot-avatar">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.17L4 17.17V4H20V16Z" fill="currentColor"/>
                            </svg>
                        </div>
                        <div class="chatbot-title">
                            <h3>Agil Support</h3>
                            <span class="chatbot-status">Online</span>
                        </div>
                    </div>
                    <div class="chatbot-controls">
                        <button class="chatbot-minimize-btn" id="minimizeBtn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6 19H18V17H6V19Z" fill="currentColor"/>
                            </svg>
                        </button>
                        <button class="chatbot-close-btn" id="closeBtn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" fill="currentColor"/>
                            </svg>
                        </button>
                    </div>
                </div>
                
                <div class="chatbot-body">
                    <div class="chatbot-messages" id="chatbotMessages">
                        <!-- Messages will be added here -->
                    </div>
                    
                    <div class="chatbot-typing" id="chatbotTyping" style="display: none;">
                        <div class="typing-indicator">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>
                
                <div class="chatbot-footer">
                    <div class="chatbot-input-container">
                        <input type="text" id="chatbotInput" placeholder="Type your question..." maxlength="500">
                        <button id="chatbotSendBtn" class="chatbot-send-btn">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2.01 21L23 12L2.01 3L2 10L17 12L2 14L2.01 21Z" fill="currentColor"/>
                            </svg>
                        </button>
                    </div>
                    
                    <div class="chatbot-quick-questions">
                        <div class="quick-questions-title">Quick Questions:</div>
                        <div class="quick-questions-grid">
                            <button class="quick-question-btn" data-question="How do I create an account?">Create Account</button>
                            <button class="quick-question-btn" data-question="What file types can I upload?">File Types</button>
                            <button class="quick-question-btn" data-question="How do I join a challenge?">Join Challenge</button>
                            <button class="quick-question-btn" data-question="Is this tool FDA cleared?">FDA Status</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(this.modal);
    }

    bindEvents() {
        // Floating button click
        this.floatingBtn.addEventListener('click', () => {
            this.toggleChat();
        });

        // Close button
        document.getElementById('closeBtn').addEventListener('click', () => {
            this.closeChat();
        });

        // Minimize button
        document.getElementById('minimizeBtn').addEventListener('click', () => {
            this.minimizeChat();
        });

        // Send button
        document.getElementById('chatbotSendBtn').addEventListener('click', () => {
            this.sendMessage();
        });

        // Enter key in input
        document.getElementById('chatbotInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });

        // Input change
        document.getElementById('chatbotInput').addEventListener('input', (e) => {
            const sendBtn = document.getElementById('chatbotSendBtn');
            sendBtn.disabled = !e.target.value.trim();
        });

        // Quick question buttons
        document.querySelectorAll('.quick-question-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const question = e.target.getAttribute('data-question');
                document.getElementById('chatbotInput').value = question;
                this.sendMessage();
            });
        });

        // Click outside to close
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeChat();
            }
        });
    }

    addWelcomeMessage() {
        this.addMessage('Hi! I\'m here to help with OncoConnect questions. Ask me about accounts, image uploads, trials, or challenges!', 'bot');
    }

    toggleChat() {
        if (this.isOpen) {
            this.closeChat();
        } else {
            this.openChat();
        }
    }

    openChat() {
        this.isOpen = true;
        this.isMinimized = false;
        this.modal.classList.add('show');
        this.floatingBtn.classList.add('active');
        document.getElementById('chatbotInput').focus();
    }

    closeChat() {
        this.isOpen = false;
        this.isMinimized = false;
        this.modal.classList.remove('show');
        this.floatingBtn.classList.remove('active');
    }

    minimizeChat() {
        this.isMinimized = !this.isMinimized;
        this.modal.classList.toggle('minimized', this.isMinimized);
    }

    async sendMessage() {
        const input = document.getElementById('chatbotInput');
        const message = input.value.trim();
        
        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');
        input.value = '';
        
        // Disable send button
        const sendBtn = document.getElementById('chatbotSendBtn');
        sendBtn.disabled = true;

        // Show typing indicator
        this.showTyping();

        try {
            const response = await fetch('http://localhost:5000/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: message })
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            this.hideTyping();
            this.addMessage(data.response, 'bot');

        } catch (error) {
            this.hideTyping();
            this.addMessage('Sorry, I encountered an error. Please try again or contact support for assistance.', 'bot');
            console.error('Chatbot error:', error);
        }

        sendBtn.disabled = false;
    }

    addMessage(text, sender) {
        const messagesContainer = document.getElementById('chatbotMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${sender}-message`;
        
        if (sender === 'user') {
            messageDiv.innerHTML = `
                <div class="message-content">${this.escapeHtml(text)}</div>
                <div class="message-time">${this.getCurrentTime()}</div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.17L4 17.17V4H20V16Z" fill="currentColor"/>
                    </svg>
                </div>
                <div class="message-content">${this.escapeHtml(text)}</div>
                <div class="message-time">${this.getCurrentTime()}</div>
            `;
        }

        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    showTyping() {
        document.getElementById('chatbotTyping').style.display = 'block';
        const messagesContainer = document.getElementById('chatbotMessages');
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    hideTyping() {
        document.getElementById('chatbotTyping').style.display = 'none';
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.chatbot = new ChatbotHelper();
});
