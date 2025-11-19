document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // Login/Register Tab Functionality
    // ----------------------------------------------------------------------
    const loginTabs = document.querySelectorAll('.login-tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (loginTabs.length > 0) {
        loginTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetId = tab.getAttribute('data-target');

                // Remove active class from all tabs
                loginTabs.forEach(t => t.classList.remove('active'));

                // Hide all tab contents
                tabContents.forEach(content => content.classList.remove('active'));

                // Set active class on clicked tab
                tab.classList.add('active');

                // Show the target content
                const targetContent = document.getElementById(targetId);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
        // Ensure the first tab is active on load
        if (loginTabs[0]) {
             loginTabs[0].click();
        }
    }

    // ----------------------------------------------------------------------
    // Supplier Profile Tab Functionality
    // ----------------------------------------------------------------------
    const supplierTabs = document.querySelectorAll('.supplier-tab-btn');
    const supplierContent = document.querySelectorAll('.supplier-content');

    if (supplierTabs.length > 0) {
        supplierTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetId = tab.getAttribute('data-target');

                // Remove active class from all tabs
                supplierTabs.forEach(t => t.classList.remove('active'));

                // Hide all content
                supplierContent.forEach(content => content.style.display = 'none');

                // Set active class on clicked tab
                tab.classList.add('active');

                // Show the target content
                const targetContent = document.getElementById(targetId);
                if (targetContent) {
                    targetContent.style.display = 'block';
                }
            });
        });
        // Ensure the first tab is active on load
        if (supplierTabs[0]) {
             supplierTabs[0].click();
        }
    }

    // ----------------------------------------------------------------------
    // Chat List Click Functionality (Dashboard/Chat)
    // ----------------------------------------------------------------------
    const chatItems = document.querySelectorAll('.chat-item');
    if (chatItems.length > 0) {
        chatItems.forEach(item => {
            item.addEventListener('click', () => {
                // Remove active class from all items
                chatItems.forEach(i => i.classList.remove('active'));
                // Set active class on the clicked item
                item.classList.add('active');
                // Optional: Simulate loading chat window content based on item ID
                const partnerName = item.querySelector('h4').textContent;
                document.getElementById('chat-partner-name').textContent = partnerName;

                // Simple simulated message loading (could be AJAX call in real app)
                const messagesWindow = document.querySelector('.messages');
                messagesWindow.innerHTML = `
                    <div class="message-bubble received">Hej! Kan du skicka specifikationer för den gröna LED-komponenten?</div>
                    <div class="message-bubble sent">Visst! Här är PDF:en. Hur många enheter behöver du?</div>
                    <div class="message-bubble received">Vi behöver 5000 enheter.</div>
                    <div class="message-bubble sent">Jag skapar en offert direkt.</div>
                `;
                // Scroll to bottom
                messagesWindow.scrollTop = messagesWindow.scrollHeight;
            });
        });
        // Auto-select the first chat item
        if (chatItems[0]) {
            chatItems[0].click();
        } else {
             // Fallback for empty chat window
             const messagesWindow = document.querySelector('.messages');
             if (messagesWindow) {
                 messagesWindow.innerHTML = '<p style="text-align: center; color: #999; margin-top: 50px;">Välj en konversation för att starta chatten.</p>';
             }
        }
    }
});