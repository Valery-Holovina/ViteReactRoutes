export const Login = () => {
  return (
    <section>
        <h2>Login Page</h2>
        <form className="login-form" onSubmit={(e) => e.preventDefault()}>
        <label>
          Email
          <input type="email" placeholder="student@itstep.ua" />
        </label>
        <label>
          Password
          <input type="password" placeholder="********" />
        </label>
        <button type="submit">Увійти</button>
      </form>
    </section>  
    )
}
 