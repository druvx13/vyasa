/*jslint plusplus: true */



//---------------From Uni to Chars---------------------//

//https://stackoverflow.com/questions/17267329/converting-unicode-character-to-string-format
//convert unicode representation to characters
function fromUni(text) {
    "use strict";
    
    return text.replace(/\\u[\dA-F]{4}/gi,
                        function (match) {
            return String.fromCharCode(parseInt(match.replace(/\\u/g, ''), 16));
        }
                       );
}

//---------------To Uni from Chars---------------------//

//https://stackoverflow.com/questions/5786483/char-to-hex-in-javascript
function toUni(input) {
    "use strict";
    var i, l;
    
    function pad_four(input) {
        var l = input.length;
        if (l === 0) {return '0000'; }
        if (l === 1) {return '000' + input; }
        if (l === 2) {return '00' + input; }
        if (l === 3) {return '0' + input; }
        return input;
    }
    var output = '';
    for (i = 0, l = input.length; i < l; i++) {output += '\\u' + pad_four(input.charCodeAt(i).toString(16)); }
    return output;
}


//--------------Function for tabs---------------------//

// https://www.w3schools.com/howto/howto_js_tabs.asp
function openTab(evt, direction) {
    "use strict";
    
    // Declare all variables
    var i, tabcontent, tablinks;

    // Get all elements with class="tabcontent" and hide them
    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    // Get all elements with class="tablinks" and remove the class "active"
    tablinks = document.getElementsByClassName("tablinks");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    // Show the current tab, and add an "active" class to the button that opened the tab
    document.getElementById(direction).style.display = "block";
    evt.currentTarget.className += " active";
}
