const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

async function setClaim() {
  const uid = "HuBlhYIChEMuue0z2ErhYkoU4h92";

  await admin.auth().setCustomUserClaims(uid, {
    streamer: true,
    admin: false,
  });

  console.log("Claims aplicadas com sucesso!");
}

setClaim();
