const tables = document.querySelectorAll('.mapping-table');

tables.forEach(table => {
    table.addEventListener('click', (e) => {
        const cell = e.target.closest('td');

        if (!cell || cell.classList.contains('row-category') || cell.innerText.trim() === "") {
            return;
        }

        const activeMode = document.querySelector('input[name="app-mode"]:checked').value;
        const textToCopy = cell.innerText.trim();

        if (activeMode === 'copy') {
            // --- MODE 1: COPY TO CLIPBOARD ---
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalBg = cell.style.backgroundColor;
                cell.style.backgroundColor = "var(--color-accent)"; 
                setTimeout(() => {
                    cell.style.backgroundColor = originalBg;
                }, 400);
            }).catch(err => {
                console.error('Clipboard action failed', err);
            });

        } else if (activeMode === 'hear') {
            // --- MODE 2: DYNAMIC AUDIO PLAYBACK ---
            const parentRow = cell.closest('tr');
            
            // Track backwards up the DOM to discover current row category
            let categoryRow = parentRow;
            while (categoryRow && !categoryRow.classList.contains('row-category')) {
                categoryRow = categoryRow.previousElementSibling;
            }
            
            // Normalization fuses cerebral and ayogav ha table header diacritics
            let categoryText = categoryRow ? categoryRow.innerText.toLowerCase().normalize('NFC') : "";
            let identifier = "";

            // 1. DETERMINE RUNTIME FILENAME INTERPRETATION
            if (categoryText.includes('ka-varga') || categoryText.includes('ca-varga') || 
                categoryText.includes('\u1e6da-varga') || categoryText.includes('ta-varga') || 
                categoryText.includes('pa-varga') || categoryText.includes('sibilants')) {
                
                // CONSONANTS: Parse via structural configuration mapping
                let hkBase = parentRow.cells[3].innerText.trim();
                let iastBase = parentRow.cells[1].innerText.trim().normalize('NFC');
                
                // Route custom named sibilants and nasals explicitly
                if (iastBase === '\u015ba') {
                    //  a -> Latin Small Letter S with Acute + 'a'
                    identifier = 'za';
                } else if (iastBase === '\u1e63a') {
                    //    -> Latin Small Letter S with Dot Below + 'a'
                    identifier = 'Sha';
                } else if (iastBase === '\u1e45a') {
                    //    -> Latin Small Letter N with Dot Above + 'a'
                    identifier = 'nga';
                } else if (iastBase === '\u00f1a') {
                    // ña -> Latin Small Letter N with Tilde + 'a'
                    identifier = 'nya';
                } else if (iastBase === '\u1e47a') {
                    //    -> Latin Small Letter N with Dot Below + 'a'
                    identifier = 'Na';
                } else if (iastBase === 'na') {
                    identifier = 'na';
                } else if (iastBase === 'ma') {
                    identifier = 'ma';
                } else {
                    // Regular consonants: Harvard-Kyoto base character + 'a'
                    identifier = hkBase;
                }
            } else {
                // VOWELS & AYOGAV HA: Specific overrides matching your exact file names
                const vowelNameMap = {
                    '\u0101': 'AA',       //   (Latin Small Letter A with Macron)
                    '\u012b': 'II',       //   (Latin Small Letter I with Macron)
                    '\u016b': 'UU',       //   (Latin Small Letter U with Macron)
                    '\u1e5b': 'R',        //   (Latin Small Letter R with Dot Below)
                    
                    '\u1e5d': 'RR',       //   (Latin Small Letter R with Dot Below and Macron)
                    'r\u0323\u0304': 'RR',
                    
                    '\u1e37': 'lR',       //                       'l\u0323': 'lR',      
                    
                    '\u1e39': 'lRR',      //   
                    'l\u0323\u0304': 'lRR',
                    
                    '\u1e43': 'anusvara', //   (Latin Small Letter M with Dot Below)
                    '\u1e25': 'visarga',  //   (Latin Small Letter H with Dot Below)
                    '\u006d\u0310': 'gm', // m  (m + Combining Candrabindu)
                    '\uf141': 'gm'        // Custom PUA Candrabindu character
                };
                
                // Normalization ensures bulletproof string consistency for vowel keys
                let baseId = parentRow.cells[1].innerText.trim().normalize('NFC');
                identifier = vowelNameMap[baseId] || baseId;
            }

            // 2. ROUTE TO DYNAMIC SUBFOLDER ARCHITECTURE
            let subfolder = "";
            
            // Check for sibilants and semivowels FIRST to avoid the "vowel" text clash
            if (categoryText.includes('sibilants')) {
                const semivowels = ['ya', 'ra', 'la', 'va'];
                // Evaluates clean plain-text identifiers instead of reading raw column 0 values
                subfolder = semivowels.includes(identifier) ? 'semi vowels/' : 'sibilants/';
            } else if (categoryText.includes('vowel') || categoryText.includes('ayogav\u0101ha')) {
                subfolder = 'vowels/';
            } else if (categoryText.includes('ka-varga')) {
                subfolder = 'gutteral/';
            } else if (categoryText.includes('ca-varga')) {
                subfolder = 'palatal/';
            } else if (categoryText.includes('\u1e6da-varga')) {
                subfolder = 'cerebral/';
            } else if (categoryText.includes('ta-varga')) {
                subfolder = 'dental/';
            } else if (categoryText.includes('pa-varga')) {
                subfolder = 'labial/';
            }

            // Bypass asset assembly if it falls inside non-audio components (Punctuation/Vedic)
            if (subfolder === "") return;

            // 3. COMPILE ASSET URI AND PLAY
            const safeFileName = encodeURIComponent(identifier);
            const audioPath = `a/audio/${subfolder}${safeFileName}.m4a`;

            // === DEBUGGING LOGS ===
            //console.log("=========================================");
            //console.log(`Cell Clicked     : "${cell.innerText.trim()}"`);
            //console.log(`Section Header   : "${categoryText.trim()}"`);
            //console.log(`File Identifier  : "${identifier}"`);
            //console.log(`Resolved Folder  : "${subfolder}"`);
            //console.log(`Full Target Path : "${audioPath}"`);
            //console.log("=========================================");

            const audio = new Audio(audioPath);
            
            const originalBg = cell.style.backgroundColor;
            cell.style.backgroundColor = "var(--color-highlight)"; 
            
            audio.play().then(() => {
                setTimeout(() => {
                    cell.style.backgroundColor = originalBg;
                }, 300);
            }).catch(err => {
                cell.style.backgroundColor = originalBg;
                console.error(`Audio file loading issue at target path: ${audioPath}`, err);
            });
        }
    });
});