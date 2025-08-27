const boxes = document.querySelectorAll('.grid-item');
const hoverOrder = [];
let isReversing = false;

boxes.forEach((box, index) => {
    box.addEventListener('mouseenter', () => {
        if (isReversing || box.classList.contains('checked')) return;
        
        hoverOrder.push(box);
        box.classList.add('checked');
        
        if (hoverOrder.length === 7) {
            setTimeout(reverseSequence, 2000);
            isReversing = true;
        }
    });
});

async function reverseSequence() {

    const reverseOrder = hoverOrder.reverse();
    
    for (const box of reverseOrder) {
        box.classList.remove('checked');
        await new Promise(resolve => setTimeout(resolve, 300));
    }

    hoverOrder.length = 0;
    isReversing = false;
}
