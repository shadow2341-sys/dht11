import React, { useEffect, useState } from "react";
import "./App.css";

import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue, set } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAyeP_F2uvyfzOoSvz-f6hD9OSmmjU3SYE",
  authDomain: "esp8266le.firebaseapp.com",
  databaseURL: "https://esp8266le-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "esp8266le",
  storageBucket: "esp8266le.firebasestorage.app",
  messagingSenderId: "319747746566",
  appId: "1:319747746566:web:32dd5dfda05d6231c88c87"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

function App() {
  const [led, setLed] = useState(false);

  useEffect(() => {
    const ledRef = ref(db, "led");

    onValue(ledRef, (snapshot) => {
      setLed(snapshot.val() === 1);
    });
  }, []);

  const toggleLed = () => {
    set(ref(db, "led"), led ? 0 : 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Smart LED Dashboard</h1>

      <div
        style={{
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          margin: "20px auto",
          backgroundColor: led ? "limegreen" : "gray",
          boxShadow: led ? "0 0 20px limegreen" : "none"
        }}
      ></div>

      <button onClick={toggleLed}>
        {led ? "Turn OFF" : "Turn ON"}
      </button>
    </div>
  );
}

export default App;