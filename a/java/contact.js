document.getElementById('contact-link').addEventListener('click', function(e) {
    e.preventDefault();
    var u = 'tristan';
    var v = 'curteis';
    var d = 'gmail' + '.' + '.com';
    window.location.href = 'mailto:' + u + v + '@' + d;
});