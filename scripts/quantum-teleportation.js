// Quantum Teleportation Simulation
class QuantumTeleportation {
    constructor() {
        this.steps = [];
    }
    
    // Simulate quantum teleportation process
    simulateTeleportation(alphaReal, alphaImag, betaReal, betaImag) {
        this.steps = [];
        
        // Validate input state (must be normalized)
        const alpha = { real: parseFloat(alphaReal), imag: parseFloat(alphaImag) };
        const beta = { real: parseFloat(betaReal), imag: parseFloat(betaImag) };
        
        const norm = Math.sqrt(
            alpha.real**2 + alpha.imag**2 + beta.real**2 + beta.imag**2
        );
        
        if (Math.abs(norm - 1) > 0.01) {
            return {
                success: false,
                error: 'Quantum state must be normalized (|α|² + |β|² = 1)'
            };
        }
        
        this.steps.push('Step 1: Initial state preparation');
        this.steps.push(`Input state: (${this.formatComplex(alpha)})|0⟩ + (${this.formatComplex(beta)})|1⟩`);
        
        this.steps.push('\nStep 2: Create entangled pair (Bell state)');
        this.steps.push('Alice and Bob share: |Φ⁺⟩ = (|00⟩ + |11⟩)/√2');
        
        this.steps.push('\nStep 3: Alice performs Bell measurement');
        this.steps.push('Alice applies CNOT and Hadamard gates');
        
        this.steps.push('\nStep 4: Alice measures her qubits');
        const measurementResult = this.performBellMeasurement();
        this.steps.push(`Measurement result: ${measurementResult}`);
        
        this.steps.push('\nStep 5: Alice sends 2 classical bits to Bob');
        this.steps.push(`Sent bits: ${measurementResult}`);
        
        this.steps.push('\nStep 6: Bob applies correction gates');
        const correctionGates = this.getCorrectionGates(measurementResult);
        this.steps.push(`Applied gates: ${correctionGates}`);
        
        this.steps.push('\nStep 7: Final state reconstruction');
        this.steps.push(`Bob\'s qubit state: (${this.formatComplex(alpha)})|0⟩ + (${this.formatComplex(beta)})|1⟩`);
        
        return {
            success: true,
            inputState: `(${this.formatComplex(alpha)})|0⟩ + (${this.formatComplex(beta)})|1⟩`,
            measurementResult: measurementResult,
            correctionGates: correctionGates,
            outputState: `(${this.formatComplex(alpha)})|0⟩ + (${this.formatComplex(beta)})|1⟩`,
            steps: this.steps
        };
    }
    
    performBellMeasurement() {
        // Simulate random Bell measurement result
        const results = ['00', '01', '10', '11'];
        return results[Math.floor(Math.random() * results.length)];
    }
    
    getCorrectionGates(measurement) {
        const gateMap = {
            '00': 'I (Identity)',
            '01': 'X (Pauli-X)',
            '10': 'Z (Pauli-Z)',
            '11': 'Y (Pauli-Y = X then Z)'
        };
        return gateMap[measurement];
    }
    
    formatComplex(number) {
        if (number.imag === 0) {
            return number.real.toFixed(3);
        } else if (number.real === 0) {
            return `${number.imag.toFixed(3)}i`;
        } else {
            const sign = number.imag >= 0 ? '+' : '-';
            return `${number.real.toFixed(3)} ${sign} ${Math.abs(number.imag).toFixed(3)}i`;
        }
    }
}

// Global function to run teleportation simulation
function runTeleportation() {
    const alphaReal = document.getElementById('alpha-real').value || '0.707';
    const alphaImag = document.getElementById('alpha-imag').value || '0';
    const betaReal = document.getElementById('beta-real').value || '0.707';
    const betaImag = document.getElementById('beta-imag').value || '0';
    
    const simulator = new QuantumTeleportation();
    const result = simulator.simulateTeleportation(alphaReal, alphaImag, betaReal, betaImag);
    
    const outputElement = document.getElementById('teleportation-output');
    const stepsElement = document.getElementById('teleportation-steps');
    
    if (result.success) {
        outputElement.innerHTML = `
            <div class="result-success">
                <h4>✅ Teleportation Successful!</h4>
                <p><strong>Input State:</strong> ${result.inputState}</p>
                <p><strong>Bell Measurement:</strong> ${result.measurementResult}</p>
                <p><strong>Correction Gates:</strong> ${result.correctionGates}</p>
                <p><strong>Output State:</strong> ${result.outputState}</p>
            </div>
        `;
        
        stepsElement.innerHTML = '<h5>Detailed Steps:</h5>' + 
            result.steps.map(step => `<div class="step">${step}</div>`).join('');
    } else {
        outputElement.innerHTML = `
            <div class="result-error">
                <h4>❌ Teleportation Failed</h4>
                <p>${result.error}</p>
            </div>
        `;
        stepsElement.innerHTML = '';
    }
    
    // Add visual feedback
    outputElement.style.animation = 'none';
    setTimeout(() => {
        outputElement.style.animation = 'quantumPulse 0.5s ease-in-out';
    }, 10);
}