export async function GET() {
  const metrics = {
    quantumResistanceLevel: 94,
    encryptionStrength: 98,
    hybridSecurityStatus: "active",
    algorithms: [
      { name: "CRYSTALS-Dilithium", type: "Signature", status: "active" },
      { name: "Kyber", type: "Key Encapsulation", status: "active" },
      { name: "SHA-256", type: "Hashing", status: "active" },
    ],
    threats: [
      { name: "Quantum Computing", status: "protected", level: "critical" },
      { name: "Harvest Now Decrypt Later", status: "protected", level: "high" },
      { name: "Side-Channel Attacks", status: "protected", level: "medium" },
    ],
    lastUpdated: new Date().toISOString(),
  }

  return Response.json(metrics)
}
