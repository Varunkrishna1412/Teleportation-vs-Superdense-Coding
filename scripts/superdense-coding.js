// Superdense Coding Simulation
class SuperdenseCoding {
    constructor() {
        this.steps = [];
    }
    
    // Simulate superdense coding process
    simulateSuperdenseCoding(classicalBits) {
        this.steps = [];
        
        this.steps.push('Step 1: Initial entanglement preparation');
        this.steps.push('Alice and Bob share entangled pair: |Φ⁺⟩ = (|00⟩ + |11⟩)/√2');
        
        this.steps.push('\nStep 2: Alice encodes classical bits');
        this.steps.push(`Classical bits to send: ${classicalBits}`);
        
        const encodingGates = this.getEncodingGates(classicalBits);
        this.steps.push(`Alice applies: ${encodingGates}`);
        
        this.steps.push('\nStep 3: Alice sends her qubit to Bob');
        this.steps.push('Quantum channel used: 1 qubit transmitted');
        
        this.steps.push('\nStep 4: Bob performs Bell measurement');
        this.steps.push('Bob applies CNOT and Hadamard gates');
        
        this.steps.push('\nStep 5: Bob decodes classical information');
        const decodedBits = this.decodeBits(classicalBits);
        this.steps.push(`Decoded bits: ${decodedBits}`);
        
        return {
            success: true,
            classicalBits: classicalBits,
            encodingGates: encodingGates,
            transmittedQubits: 1,
            decodedBits: decodedBits,
            steps: this.steps
        };
    }
    
    getEncodingGates(bits) {
        const gateMap = {
            '00': 'I (Identity gate)',
            '01': 'X (Pauli-X gate)',
            '10': 'Z (Pauli-Z gate)',
            '11': 'Y (Pauli-Y gate = X then Z)'
        };
        return gateMap[bits];
    }
    
    decodeBits(bits) {
        // In ideal conditions, decoding should match original bits
        return bits;
    }
    
    // Additional educational information
    getProtocolDetails() {
        return {
            name: "Superdense Coding",
            inventor: "Charles H. Bennett and Stephen Wiesner",
            year: "1992",
            advantage: "Transmits 2 classical bits using 1 qubit",
            requirements: "Pre-shared entanglement, quantum channel, classical channel"
        };
    }
}

// Global function to run superdense coding simulation
function runSuperdenseCoding() {
    const classicalBits = document.getElementById('classical-bits').value;
    
    const simulator = new SuperdenseCoding();
    const result = simulator.simulateSuperdenseCoding(classicalBits);
    
    const outputElement = document.getElementById('superdense-output');
    const stepsElement = document.getElementById('superdense-steps');
    
    if (result.success) {
        outputElement.innerHTML = `
            <div class="result-success">
                <h4>✅ Superdense Coding Successful!</h4>
                <p><strong>Original Bits:</strong> ${result.classicalBits}</p>
                <p><strong>Encoding Gates:</strong> ${result.encodingGates}</p>
                <p><strong>Qubits Transmitted:</strong> ${result.transmittedQubits}</p>
                <p><strong>Decoded Bits:</strong> ${result.decodedBits}</p>
                <p><strong>Efficiency:</strong> 2 classical bits / 1 qubit = 2x classical limit</p>
            </div>
        `;
        
        stepsElement.innerHTML = '<h5>Detailed Steps:</h5>' + 
            result.steps.map(step => `<div class="step">${step}</div>`).join('');
            
        // Show protocol details
        const details = simulator.getProtocolDetails();
        stepsElement.innerHTML += `
            <div class="protocol-details">
                <h5>Protocol Information:</h5>
                <p><strong>Inventor:</strong> ${details.inventor} (${details.year})</p>
                <p><strong>Key Advantage:</strong> ${details.advantage}</p>
                <p><strong>Requirements:</strong> ${details.requirements}</p>
            </div>
        `;
    } else {
        outputElement.innerHTML = `
            <div class="result-error">
                <h4>❌ Superdense Coding Failed</h4>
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