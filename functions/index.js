const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { onCall, HttpsError } = require("firebase-functions/v2/https");

initializeApp();
const db = getFirestore();

/**
 * Cloud Function: cria ou atualiza um usuário no Firestore
 * Chamado pelo Next.js após o login
 */
exports.createOrUpdateUser = onCall(async (request) => {
  const user = request.auth;

  if (!user) {
    throw new HttpsError("unauthenticated", "Usuário não autenticado.");
  }

  const uid = user.uid;
  const email = user.token.email || "";

  const userRef = db.collection("users").doc(uid);
  const snap = await userRef.get();

  if (!snap.exists) {
    await userRef.set({
      email,
      role: "streamer",
      active: true,
      liveId: uid,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });
    return { status: "created" };
  }

  await userRef.update({
    updatedAt: FieldValue.serverTimestamp(),
  });

  return { status: "updated" };
});
