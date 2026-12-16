// Function for Devanagari Copy
function copyDevanagari() {
    const devBox = document.getElementById('devout');
    const btn = document.getElementById('copy-dev-btn');
    
    const textToCopy = devBox.innerText.includes("appear in this box") ? "" : devBox.innerText;

    if (textToCopy.trim() === "") return;

    navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = btn.innerText;
        btn.innerText = 'Copied'; // Updated as requested
        btn.style.backgroundColor = '#e7e5db'; // --color-bg-page
        btn.style.color = '#b2603b';           // --color-action
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = '';
            btn.style.color = '';
        }, 2000);
    });
}

// Function for Roman Copy
function copyRoman() {
    const romBox = document.getElementById('romout');
    const btn = document.getElementById('copy-rom-btn');
    
    const textToCopy = (romBox.dataset.rawText !== undefined) ? romBox.dataset.rawText : (romBox.innerText.includes("appear in this box") ? "" : romBox.innerText);

    if (textToCopy.trim() === "") return;

    navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = btn.innerText;
        btn.innerText = 'Copied'; 
		btn.style.backgroundColor = '#e7e5db'; // --color-bg-page
        btn.style.color = '#b2603b';           // --color-action
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = '';
            btn.style.color = '';
        }, 2000);
    });
}

// Function for Devanagari Delete
function clearDevanagari() {
    document.getElementById('romin').value = '';
    document.getElementById('devout').innerHTML = '<div class="OutputPlaceholder">Devan\u0101gar\u012B will appear in this box when Roman Transliteration is typed or pasted in the box above.</div>';

    	
    	const btn = document.getElementById("clear-dev-btn");
    	
    	const originalText = btn.innerText;
        btn.innerText = 'Deleted'; 
		btn.style.backgroundColor = '#e7e5db'; // --color-bg-page
        btn.style.color = '#b2603b';           // --color-action
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = '';
            btn.style.color = '';
        }, 2000);

}

// Function for Roman Delete
function clearRoman() {
    document.getElementById('devin').value = '';
    document.getElementById('romout').innerHTML = '<div class="OutputPlaceholder">Roman transliteration will appear in this box when Devan\u0101gar\u012B is typed or pasted in the box above.</div>';
    delete document.getElementById('romout').dataset.rawText;


    	const btn = document.getElementById("clear-rom-btn");
    	
    	const originalText = btn.innerText;
        btn.innerText = 'Deleted'; 
		btn.style.backgroundColor = '#e7e5db'; // --color-bg-page
        btn.style.color = '#b2603b';           // --color-action
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = '';
            btn.style.color = '';
        }, 2000);


}