const { slh_dsa_sha2_128s } = require('slh-dsa');
// Generate keypair
const { publicKey, secretKey } = slh_dsa_sha2_128s.keygen();
// Sign a message
const message = new TextEncoder().encode('Post-Quantum Cryptography is the future!');
const signature = slh_dsa_sha2_128s.sign(message, secretKey);
// Verify the signature
const isValid = slh_dsa_sha2_128s.verify(signature, message, publicKey);
console.log('Signature valid:', isValid);