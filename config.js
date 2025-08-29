import firebase from "firebase/compat/app";
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

export const firebaseConfig = {

        apiKey: "AIzaSyD98kkpWfuKwRQphjkhkNm-NjjiQk8z5-Q",
        authDomain: "phoneauth-22156.firebaseapp.com",
        databaseURL: "https://phoneauth-22156-default-rtdb.asia-southeast1.firebasedatabase.app",
        projectId: "phoneauth-22156",
        storageBucket: "phoneauth-22156.appspot.com",
        messagingSenderId: "480259692339",
        appId: "1:480259692339:web:6c96ececdec7913a79d046"
}
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
