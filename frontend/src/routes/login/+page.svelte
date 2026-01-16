<script lang="ts">
  import { login, register } from '$lib/api';
  import { goto } from '$app/navigation';

  let email = '';
  let password = '';
  let name = '';
  let isLogin = true;
  let loading = false;
  let error = '';

  async function handleSubmit() {
  error = '';
  loading = true;

  try {
    if (isLogin) {
      // LOGIN → DASHBOARD
      await login(email, password);
      goto('/');
    } else {
      // REGISTER → LOGIN
      await register(name, email, password);

      // reset fields
      name = '';
      password = '';
      isLogin = true;   // 🔥 switch to login mode
    }
  } catch (e: any) {
    error = e.message || 'Authentication failed';
  } finally {
    loading = false;
  }
}

</script>

<div class="universe">
  <div class="card">
    <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
    <p class="sub">
      {isLogin ? 'Login to your universe' : 'Join the universe'}
    </p>

    <form on:submit|preventDefault={handleSubmit}>
      {#if !isLogin}
        <input type="text" placeholder="Full Name" bind:value={name} required />
      {/if}

      <input type="email" placeholder="Email" bind:value={email} required />
      <input type="password" placeholder="Password" bind:value={password} required />

      <button disabled={loading}>
        {loading ? 'Processing...' : isLogin ? 'Login' : 'Register'}
      </button>
    </form>

    {#if error}
      <p class="error">{error}</p>
    {/if}

    <p class="switch">
      {isLogin ? "Don't have an account?" : 'Already registered?'}
      <span on:click={() => (isLogin = !isLogin)}>
        {isLogin ? 'Register' : 'Login'}
      </span>
    </p>
  </div>
</div>

<style>
/* 🌌 UNIVERSE BACKGROUND */
.universe {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(circle at 20% 20%, #6a00ff, transparent 40%),
    radial-gradient(circle at 80% 30%, #00d4ff, transparent 40%),
    radial-gradient(circle at 50% 80%, #ff00c8, transparent 40%),
    linear-gradient(120deg, #05010d, #020024);
  animation: move 20s infinite alternate;
  font-family: 'Inter', 'Segoe UI', sans-serif;
}

@keyframes move {
  0% { background-position: 0% 0%; }
  100% { background-position: 100% 100%; }
}

/* 🧊 GLASS CARD */
.card {
  width: 380px;
  padding: 36px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.15),
    0 30px 60px rgba(0, 0, 0, 0.6);
  color: #fff;
}

/* TEXT */
h1 {
  text-align: center;
  margin-bottom: 6px;
  font-size: 26px;
}

.sub {
  text-align: center;
  font-size: 14px;
  color: #ccc;
  margin-bottom: 26px;
}

/* INPUTS */
input {
  width: 100%;
  padding: 14px;
  margin-bottom: 14px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  outline: none;
  font-size: 14px;
}

input::placeholder {
  color: #bbb;
}

input:focus {
  border-color: #00eaff;
  box-shadow: 0 0 12px rgba(0, 234, 255, 0.6);
}

/* BUTTON */
button {
  width: 100%;
  padding: 14px;
  margin-top: 10px;
  border-radius: 12px;
  border: none;
  font-weight: bold;
  font-size: 15px;
  color: #000;
  background: linear-gradient(135deg, #00eaff, #6a00ff);
  cursor: pointer;
  transition: 0.3s ease;
}

button:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 30px rgba(0, 234, 255, 0.4);
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* ERROR */
.error {
  margin-top: 12px;
  text-align: center;
  color: #ff6b6b;
  font-size: 14px;
}

/* SWITCH */
.switch {
  margin-top: 20px;
  text-align: center;
  font-size: 14px;
  color: #ccc;
}

.switch span {
  color: #00eaff;
  font-weight: bold;
  cursor: pointer;
  margin-left: 6px;
}

.switch span:hover {
  text-decoration: underline;
}
</style>
