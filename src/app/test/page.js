"use client";

import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";

export default function TestPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const load = async () => {
      const snapshot = await getDocs(collection(db, "players"));
      setData(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };

    load();
  }, []);

  return (
    <div>
      <h1>Teste Firebase</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
