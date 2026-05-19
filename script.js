document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    const body = document.body;
    
    // Default is dark mode (no class needed). Light mode = 'light-mode' class.
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        updateIcon(false);
    } else {
        updateIcon(true); // dark by default
    }

    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        const isDark = !body.classList.contains('light-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateIcon(isDark);
    });

    function updateIcon(isDark) {
        themeIcon.className = '';
        themeIcon.classList.add('ph', isDark ? 'ph-sun' : 'ph-moon');
    }

    // --- Copy Bank Account ---
    const copyBtn = document.getElementById('copy-bank-btn');
    const bankAccount = document.getElementById('bank-account');
    const copyToast = document.getElementById('copy-toast');

    if (copyBtn && bankAccount) {
        copyBtn.addEventListener('click', async () => {
            const accountNumber = bankAccount.textContent.trim();
            
            try {
                await navigator.clipboard.writeText(accountNumber);
            } catch (err) {
                // Fallback for older browsers
                const textarea = document.createElement('textarea');
                textarea.value = accountNumber;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
            }

            // Update button state
            const btnIcon = copyBtn.querySelector('i');
            const btnText = copyBtn.querySelector('.copy-btn-text');
            
            copyBtn.classList.add('copied');
            btnIcon.className = 'ph ph-check';
            btnText.textContent = 'Đã copy!';

            // Show toast
            if (copyToast) {
                copyToast.classList.add('show');
            }

            // Reset after 2s
            setTimeout(() => {
                copyBtn.classList.remove('copied');
                btnIcon.className = 'ph ph-copy';
                btnText.textContent = 'Copy';
                if (copyToast) {
                    copyToast.classList.remove('show');
                }
            }, 2000);
        });
    }
});
