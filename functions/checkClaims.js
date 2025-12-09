const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

async function check(email) {
  const user = await admin.auth().getUserByEmail(email);
  console.log("Custom Claims:", user.customClaims);
}

check(process.argv[2]);
