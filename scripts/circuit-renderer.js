// Circuit renderer with image support and fallback
class CircuitRenderer {
    static initCircuits() {
        this.setupImageFallbacks();
        this.setupCircuitInteractions();
    }

    static setupImageFallbacks() {
        // Check if images loaded successfully, if not show SVG fallback
        const images = document.querySelectorAll('.circuit-image');
        images.forEach(img => {
            img.onerror = () => {
                const fallback = img.parentElement.querySelector('.circuit-fallback');
                this.renderSVGFallback(fallback, img.alt);
            };
            
            // Also check if image exists
            fetch(img.src)
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Image not found');
                    }
                })
                .catch(() => {
                    const fallback = img.parentElement.querySelector('.circuit-fallback');
                    this.renderSVGFallback(fallback, img.alt);
                });
        });
    }

    static renderSVGFallback(container, type) {
        if (type.includes('Teleportation')) {
            container.innerHTML = this.createTeleportationSVG();
        } else if (type.includes('Superdense')) {
            container.innerHTML = this.createSuperdenseSVG();
        }
    }

    static createTeleportationSVG() {
        return `
            <svg width="100%" height="200" viewBox="0 0 500 200" xmlns="http://www.w3.org/2000/svg">
                <style>
                    .qubit-line { stroke: #0ff0fc; stroke-width: 2; }
                    .gate { fill: #8a2be2; }
                    .measure { fill: #ff00ff; }
                    .classical { stroke: #00ff00; stroke-width: 2; stroke-dasharray: 5,5; }
                    .text { fill: white; font-family: Arial; font-size: 10px; }
                </style>
                
                <line x1="30" y1="50" x2="470" y2="50" class="qubit-line"/>
                <line x1="30" y1="100" x2="470" y2="100" class="qubit-line"/>
                <line x1="30" y1="150" x2="470" y2="150" class="qubit-line"/>
                
                <text x="10" y="55" class="text">|ψ⟩</text>
                <text x="10" y="105" class="text">|0⟩</text>
                <text x="10" y="155" class="text">|0⟩</text>
                
                <rect x="80" y="35" width="25" height="25" class="gate"/>
                <text x="87" y="52" class="text">H</text>
                
                <circle cx="150" cy="50" r="6" class="gate"/>
                <circle cx="150" cy="100" r="6" class="measure"/>
                
                <rect x="200" y="35" width="25" height="25" class="gate"/>
                <text x="207" y="52" class="text">H</text>
                
                <circle cx="250" cy="50" r="6" class="gate"/>
                <circle cx="250" cy="100" r="6" class="measure"/>
                
                <rect x="300" y="35" width="20" height="20" class="measure"/>
                <text x="305" y="48" class="text">M</text>
                <rect x="300" y="85" width="20" height="20" class="measure"/>
                <text x="305" y="98" class="text">M</text>
                
                <line x1="310" y1="55" x2="350" y2="140" class="classical"/>
                <line x1="310" y1="105" x2="380" y2="140" class="classical"/>
                
                <circle cx="350" cy="150" r="6" class="gate"/>
                <text x="345" y="155" class="text">X</text>
                <circle cx="380" cy="150" r="6" class="gate"/>
                <text x="375" y="155" class="text">Z</text>
                
                <text x="420" y="155" class="text">|ψ⟩</text>
            </svg>
            <div style="text-align: center; color: #b8b8ff; margin-top: 10px; font-size: 0.8rem;">
                Circuit diagram (SVG fallback - upload teleportation-circuit.png for better quality)
            </div>
        `;
    }

    static createSuperdenseSVG() {
        return `
            <svg width="100%" height="180" viewBox="0 0 500 180" xmlns="http://www.w3.org/2000/svg">
                <style>
                    .qubit-line { stroke: #0ff0fc; stroke-width: 2; }
                    .gate { fill: #8a2be2; }
                    .measure { fill: #ff00ff; }
                    .text { fill: white; font-family: Arial; font-size: 10px; }
                </style>
                
                <line x1="30" y1="70" x2="470" y2="70" class="qubit-line"/>
                <line x1="30" y1="130" x2="470" y2="130" class="qubit-line"/>
                
                <text x="10" y="75" class="text">Alice</text>
                <text x="10" y="135" class="text">Bob</text>
                
                <rect x="80" y="55" width="25" height="25" class="gate"/>
                <text x="87" y="72" class="text">H</text>
                
                <circle cx="120" cy="130" r="6" class="gate"/>
                
                <rect x="180" y="55" width="25" height="25" class="gate"/>
                <text x="185" y="72" class="text">U</text>
                
                <line x1="225" y1="70" x2="300" y2="70" class="qubit-line" stroke-dasharray="5,5"/>
                
                <circle cx="330" cy="130" r="6" class="gate"/>
                <rect x="360" y="115" width="25" height="25" class="gate"/>
                <text x="367" y="132" class="text">H</text>
                
                <rect x="400" y="115" width="20" height="20" class="measure"/>
                <text x="405" y="128" class="text">M</text>
                
                <text x="440" y="128" class="text">Bits</text>
            </svg>
            <div style="text-align: center; color: #b8b8ff; margin-top: 10px; font-size: 0.8rem;">
                Circuit diagram (SVG fallback - upload superdense-circuit.png for better quality)
            </div>
        `;
    }

    static setupCircuitInteractions() {
        // Add hover effects to steps
        const stepItems = document.querySelectorAll('.step-item');
        stepItems.forEach((step, index) => {
            step.addEventListener('mouseenter', () => {
                step.style.background = 'rgba(10, 240, 252, 0.15)';
                step.style.borderLeftColor = 'var(--quantum-pink)';
            });
            
            step.addEventListener('mouseleave', () => {
                step.style.background = 'rgba(255, 255, 255, 0.05)';
                step.style.borderLeftColor = 'var(--quantum-blue)';
            });
        });
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    CircuitRenderer.initCircuits();
});