const textarea = document.getElementById('messageInput');
        const counter = document.getElementById('counter');
        const warning = document.getElementById('warning');
        const maxChars = 200;

        textarea.addEventListener('input', function() {
            const length = textarea.value.length;
            const remaining = maxChars - length;
            
            counter.textContent = length + '/' + maxChars + ' characters';
            
            if (length >= maxChars) {
                warning.style.display = 'block';
            } else {
                warning.style.display = 'none';
    }}
)