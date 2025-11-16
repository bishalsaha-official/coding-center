document.addEventListener('DOMContentLoaded', function () {
    const wheel = document.getElementById('wheel');
    const spinButton = document.getElementById('spin-button');
    const resultModal = document.getElementById('result-modal');
    const discountResult = document.getElementById('discount-result');
    const closeModal = document.getElementById('close-modal');

    // Discount options
    const discounts = ['20%', '30%', '40%', '50%', '90%'];
    const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6'];

    // Create wheel sections
    function createWheel() {
        wheel.innerHTML = '';
        const sectionAngle = 360 / discounts.length;

        discounts.forEach((discount, index) => {
            const section = document.createElement('div');
            section.className = 'wheel-section';
            section.style.backgroundColor = colors[index];
            section.style.transform = `rotate(${index * sectionAngle}deg)`;
            section.innerHTML = `<span style="transform: rotate(${sectionAngle / 2}deg)">${discount}</span>`;
            wheel.appendChild(section);
        });
    }

    // Spin the wheel
    function spinWheel() {
        // Disable button during spin
        spinButton.disabled = true;
        spinButton.textContent = 'Spinning...';

        // Calculate random rotation (multiple full rotations + random section)
        const fullRotations = 5; // Number of full rotations
        const sectionAngle = 360 / discounts.length;
        const randomSection = Math.floor(Math.random() * discounts.length);
        const targetRotation = fullRotations * 360 + (360 - (randomSection * sectionAngle + sectionAngle / 2));

        // Apply rotation with easing
        wheel.style.transform = `rotate(${targetRotation}deg)`;

        // Show result after animation completes
        setTimeout(() => {
            showResult(discounts[randomSection]);
            spinButton.disabled = false;
            spinButton.textContent = 'CLICK TO SPIN';
        }, 5000);
    }

    // Show result modal
    function showResult(discount) {
        discountResult.textContent = `${discount} OFF`;
        resultModal.style.display = 'flex';
    }

    // Close modal
    function closeResultModal() {
        resultModal.style.display = 'none';
    }

    // Event listeners
    spinButton.addEventListener('click', spinWheel);
    closeModal.addEventListener('click', closeResultModal);

    // Close modal when clicking outside
    resultModal.addEventListener('click', function (e) {
        if (e.target === resultModal) {
            closeResultModal();
        }
    });

    // Initialize wheel
    createWheel();
});