// Akumalang

function alfa(item) {
    const cleanChar = item.replace(/[\u25CC\u00A0]/g, '');
    const input = document.getElementById("bar");
    if (!input) return;

    input.focus();

    // Méthode moderne (Standard)
    if (typeof input.selectionStart === 'number') {
        const start = input.selectionStart;
        const end = input.selectionEnd;
        
        input.value = input.value.substring(0, start) + cleanChar + input.value.substring(end);
        
        const newPos = start + cleanChar.length;
        input.selectionStart = input.selectionEnd = newPos;
    } 
    // Fallback IE (très ancien)
    else if (document.selection) {
        const range = document.selection.createRange();
        range.text = cleanChar;
        range.select();
    } 
    else {
        input.value += cleanChar;
    }
  
    if (isExpanded) {
        autoResize();
        // Optionnel : maintient le focus visuel sur le bas du cadre
        input.scrollTop = input.scrollHeight;
    }
}
