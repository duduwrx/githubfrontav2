document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const email = document.getElementById('login-email').value;
        const senha = document.getElementById('login-senha').value;
        
        if (email && senha) {
            alert('Login bem-sucedido! Redirecionando para o sistema.');
            window.location.href = 'dashboard.html'; 
        } else {
            alert('Por favor, preencha todos os campos.');
        }
    });
});