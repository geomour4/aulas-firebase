// 1. Importação das bibliotecas
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// 2. Sua configuração do firebase
const firebaseConfig = {
  apiKey: "AIzaSyAk93aNh9XTFtq_fmeVV9-M1rw7mElG8oM",
  authDomain: "aula1-firebase-f2107.firebaseapp.com",
  projectId: "aula1-firebase-f2107",
  storageBucket: "aula1-firebase-f2107.firebasestorage.app",
  messagingSenderId: "523401066647",
  appId: "1:523401066647:web:37becb0d865718aa3491d2"
};

// 3. Inicialização das configurações
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 4. Função de Cadastro
window.cadastrarComEmail= function() {
    // Pegar os valores que o usuário digitou
    const email = document.getElementById('email').value; 
    const password = document.getElementById('password').value;

    // O que vai enviar para o Firebase criar a conta
    createUserWithEmailAndPassword(auth, email, password) 
        .then((userCredential) => {
            alert("Sucesso! Usuário: " + userCredential.user.email);
        })
        .catch((error) => {
            alert("Erro: " + error.message);
        });
}



