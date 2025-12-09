const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

async function setAssistant(email, streamerUid) {
  try {
    const user = await admin.auth().getUserByEmail(email);

    await admin.auth().setCustomUserClaims(user.uid, {
      streamer: true,
      assistant: true,
      ownerUid: streamerUid,
    });

    console.log(`Auxiliar definido com sucesso!
Email: ${email}
UID do dono: ${streamerUid}
`);
  } catch (error) {
    console.error("Erro:", error);
  }
}

const email = process.argv[2];
const streamerUid = process.argv[3];

if (!email || !streamerUid) {
  console.log("Uso: node setAssistant.js email@teste.com STREAMER_UID");
  process.exit(1);
}

setAssistant(email, streamerUid);
