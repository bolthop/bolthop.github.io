document.addEventListener('DOMContentLoaded', () => {
    const shortenerForm = document.getElementById('shortener-form');
    const longUrlInput = document.getElementById('long-url');
    const resultCard = document.getElementById('result-card');
    const shortUrlOutput = document.getElementById('short-url-output');
    const copyBtn = document.getElementById('copy-btn');
    const generationSpeed = document.getElementById('generation-speed');

    shortenerForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        
        const longUrl = longUrlInput.value.trim();
        if (!longUrl) return;

        const startTime = performance.now();

        try {
            const response = await fetch('https://bolthop.aergthsdfg.workers.dev/api/shorten', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ longUrl })
            });

            if (!response.ok) throw new Error();

            const data = await response.json();
            const endTime = performance.now();
            const executionTime = (endTime - startTime).toFixed(2);

            const generatedShortUrl = `https://bolthop.aergthsdfg.workers.dev/${data.shortKey}`;

            shortUrlOutput.value = generatedShortUrl;
            generationSpeed.textContent = `${executionTime}ms`;
            resultCard.classList.remove('hidden');
        } catch (err) {
            alert('Failed to connect to Worker.');
        }

        longUrlInput.value = '';
    });

    copyBtn.addEventListener('click', function () {
        shortUrlOutput.select();
        shortUrlOutput.setSelectionRange(0, 99999);
        
        navigator.clipboard.writeText(shortUrlOutput.value).then(() => {
            copyBtn.textContent = "Copied!";
            copyBtn.style.borderColor = "var(--success)";
            copyBtn.style.color = "var(--success)";
            
            setTimeout(() => {
                copyBtn.textContent = "Copy";
                copyBtn.style.borderColor = "var(--border-subtle)";
                copyBtn.style.color = "var(--text-main)";
            }, 1500);
        });
    });
});