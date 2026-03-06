document.addEventListener('DOMContentLoaded', () => {
    // Typing effect for .typing-effect (single line, e.g. index.html)
    const singleLineElements = document.querySelectorAll('.typing-effect');
    singleLineElements.forEach(el => {
        const text = el.textContent.replace(/_$/, ''); // Remove trailing _ if present
        el.textContent = '';
        // Create a span for the text and a span for the cursor
        const textSpan = document.createElement('span');
        const cursorSpan = document.createElement('span');
        cursorSpan.className = 'cursor';
        cursorSpan.textContent = '_';
        el.innerHTML = '';
        el.appendChild(textSpan);
        el.appendChild(cursorSpan);
        let i = 0;
        let typingDone = false;
        function typeWriter() {
            if (i <= text.length) {
                textSpan.textContent = text.slice(0, i);
                cursorSpan.style.visibility = 'visible';
                i++;
                setTimeout(typeWriter, 50);
            } else {
                typingDone = true;
                blinkCursor();
            }
        }
        function blinkCursor() {
            let visible = true;
            setInterval(() => {
                if (typingDone) {
                    cursorSpan.style.visibility = visible ? 'visible' : 'hidden';
                    visible = !visible;
                }
            }, 400);
        }
        typeWriter();
    });

    // Block-by-block typing effect for database.html
    const blocks = document.querySelectorAll('.typing-effect-block');
    let blockIndex = 0;

    function showBlockWithTyping(block, onComplete) {
        // Hide all text content before showing the block
        const elementsToType = [];
        // Only animate direct children: h3, p, .tech-details
        block.querySelectorAll('h3, p, .tech-details').forEach(el => {
            // For .tech-details, animate subsystem-logs and each span separately
            if (el.classList.contains('tech-details')) {
                const logs = el.querySelector('.subsystem-logs');
                if (logs) {
                    elementsToType.push(logs);
                }
                el.querySelectorAll('span').forEach(span => {
                    elementsToType.push(span);
                });
            } else {
                elementsToType.push(el);
            }
        });
        // Store original text and clear
        const originalTexts = elementsToType.map(el => el.textContent);
        elementsToType.forEach(el => { el.textContent = ''; });
        block.classList.remove('hidden-block');
        let idx = 0;
        function typeNext() {
            if (idx >= elementsToType.length) {
                if (typeof onComplete === 'function') onComplete();
                return;
            }
            const el = elementsToType[idx];
            const text = originalTexts[idx];
            let i = 0;
            function typeWriter() {
                if (i < text.length) {
                    el.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 15);
                } else {
                    idx++;
                    setTimeout(typeNext, 100);
                }
            }
            typeWriter();
        }
        typeNext();
    }

    function revealNextBlock() {
        if (blockIndex >= blocks.length) return;
        const block = blocks[blockIndex];
        showBlockWithTyping(block, () => {
            blockIndex++;
            revealNextBlock();
        });
    }

    if (blocks.length > 0) {
        revealNextBlock();
    }


    // Track footer hover in Google Analytics
    const footerElement = document.querySelector('footer');
    if (footerElement) {
        let footerHoverTracked = false;
        footerElement.addEventListener('mouseenter', () => {
            if (!footerHoverTracked) {
                gtag('event', 'footer_hover', {
                    'event_category': 'engagement',
                    'event_label': 'footer_interaction',
                    'app_name': 'machine_spirit_interface',
                    'screen_name': 'index'
                });
                footerHoverTracked = true; // Only track once per page load
            }
        });
    }

});