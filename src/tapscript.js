// Tapscript opcode set (BIP342)
// New opcodes active in Tapscript execution
const TAPSCRIPT_OPCODES = {
  OP_CHECKSIGADD: 0xba,  // New in Tapscript
  OP_CHECKSIG: 0xac,
  OP_CHECKSIGVERIFY: 0xad,
  OP_CHECKMULTISIG: 0xae,    // Disabled in Tapscript
};
module.exports = { TAPSCRIPT_OPCODES };
