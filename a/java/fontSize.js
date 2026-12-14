document.addEventListener("DOMContentLoaded", () => {
  
  const setupSlider = (sliderId, valId, cssVariable) => {
    const slider = document.getElementById(sliderId);
    const valDisplay = document.getElementById(valId);
    
    if (slider && valDisplay) {
      slider.addEventListener('input', (e) => {
        const value = e.target.value + 'px';
        
        
        console.log(`Setting ${cssVariable} to ${value}`);
        
        // This updates the CSS variable defined in your :root block
        document.documentElement.style.setProperty(cssVariable, value);
        
        // This updates the label text
        valDisplay.textContent = value;
      });
    }
  };

  // These strings match your CSS :root block exactly
  setupSlider('roman-size', 'roman-val', '--roman-size');
  setupSlider('dev-size', 'dev-val', '--dev-size');
  
});

