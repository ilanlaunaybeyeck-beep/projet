import "../src/Loginpage.css";
function Login() {
  return (
    <div className="-container">
      <div className="login-box">
        <h1>Productivité+</h1>
        <p>Connectez-vous à votre compte</p>
        <label>E-mail</label>
        <input type="email" placeholder="jean.dupont@example.com" />
        <label>Mot de passe</label>
        <input type="password" placeholder="********" />
        <button>Se connecter</button>
        <p>
          Pas de compte ? <a href="/signup">Créer un compte</a>
        </p>
      </div>
    </div>
  );
}
export default Loginpage;