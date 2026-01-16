<script lang="ts">
	import { goto } from '$app/navigation';

	/* UI state */
	let delay = 20;
	let batch = false;
	let schedule = false;

	/* Email form */
	let subject = '';
	let body = '';
	let FirstName='';

	/* Status */
	let loading = false;
	let message = '';
	let error = '';

	function goToLogin() {
		goto('/login');
	}

	async function sendEmails() {
		/* client-side validation */
		if (!subject.trim() || !body.trim()) {
			error = 'Subject and email body are required';
			return;
		}

		loading = true;
		error = '';
		message = '';

		try {
			const res = await fetch('http://localhost:3000/send', {
				method: 'POST',
				credentials: 'include',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					subject,
					body,
					delay,
					batch,
					schedule
				})
			});

			const data = await res.json();

			if (!res.ok) {
				throw new Error(data.message || 'Failed to send emails');
			}

			message = 'Emails sent successfully 🚀';
			subject = '';
			body = '';
		} catch (e: any) {
			error = e.message || 'Something went wrong';
		} finally {
			loading = false;
		}
	}
</script>

<div class="page">
	<header class="topbar">
		<h1>🚀 Bulk Email Sender</h1>

		<nav>
			<a>Compose</a>
			<a>Reports</a>
			<a>My Configs</a>
		</nav>

		<button class="user login-btn" on:click={goToLogin}>
			🔐 Login
		</button>
	</header>

	<main class="grid">
		<section class="card">
			<h3>📧 SMTP Configuration</h3>
			<select>
				<option>Select configuration</option>
			</select>
			<button class="secondary">+ Add New</button>
		</section>

		<section class="card">
			<h3>📂 File Upload</h3>

			<label>Contacts Excel *</label>
			<input type="file" />

			<label>HTML Template (optional)</label>
			<input type="file" />

			<label>Delay (seconds)</label>
			<input type="number" bind:value={delay} />

			<div class="info">
				Gmail → Use App Passwords only
			</div>
		</section>

		<section class="card wide">
			<h3>✉ Email Content</h3>

			<label>Subject *</label>
			<input
				type="text"
				placeholder="Hello {{FirstName}}, welcome!"
				bind:value={subject}
			/>

			<label>Email Body *</label>
			<textarea
				rows="8"
				placeholder="Write your email content here..."
				bind:value={body}
			/>

			<button
				class="send-btn"
				on:click={sendEmails}
				disabled={loading}
			>
				{loading ? 'Sending...' : '🚀 Send Emails'}
			</button>

			{#if message}
				<p class="success">{message}</p>
			{/if}

			{#if error}
				<p class="error">{error}</p>
			{/if}
		</section>

		<section class="card">
			<h3>⚡ Batch Processing</h3>
			<label class="toggle">
				<input type="checkbox" bind:checked={batch} />
				Enable batch mode
			</label>
		</section>

		<section class="card">
			<h3>⏰ Schedule</h3>
			<label class="toggle">
				<input type="checkbox" bind:checked={schedule} />
				Schedule later
			</label>
		</section>
	</main>
</div>

<style>
.page {
	min-height: 100vh;
	background: radial-gradient(circle at top, #1b2735, #090a0f);
	color: white;
	font-family: Inter, system-ui;
}

/* Top bar */
.topbar {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 16px 32px;
	backdrop-filter: blur(12px);
	background: rgba(255, 255, 255, 0.05);
}

nav a {
	margin: 0 12px;
	cursor: pointer;
	opacity: 0.8;
}

nav a:hover {
	opacity: 1;
}

.user {
	background: rgba(255,255,255,0.15);
	border: none;
	color: white;
	padding: 8px 16px;
	border-radius: 999px;
	cursor: pointer;
}

/* Grid */
.grid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
	gap: 24px;
	padding: 32px;
}

/* Glass card */
.card {
	background: rgba(255, 255, 255, 0.08);
	backdrop-filter: blur(14px);
	border-radius: 16px;
	padding: 20px;
	box-shadow: 0 10px 40px rgba(0,0,0,0.4);
}

.card.wide {
	grid-column: span 2;
}

input,
textarea,
select {
	width: 100%;
	margin-top: 6px;
	margin-bottom: 12px;
	padding: 10px;
	border-radius: 8px;
	border: none;
	background: rgba(0,0,0,0.4);
	color: white;
}

.secondary {
	background: transparent;
	border: 1px solid rgba(255,255,255,0.4);
	color: white;
	padding: 8px;
	border-radius: 8px;
	cursor: pointer;
}

.info {
	background: rgba(255, 200, 0, 0.15);
	padding: 10px;
	border-radius: 8px;
	font-size: 13px;
}

.toggle {
	display: flex;
	align-items: center;
	gap: 8px;
}

.send-btn {
	width: 100%;
	padding: 14px;
	border-radius: 10px;
	border: none;
	font-size: 16px;
	font-weight: 600;
	color: white;
	background: linear-gradient(135deg, #2563eb, #1e40af);
	cursor: pointer;
}

.send-btn:disabled {
	opacity: 0.6;
	cursor: not-allowed;
}

.success {
	color: #4ade80;
	margin-top: 10px;
}

.error {
	color: #f87171;
	margin-top: 10px;
}
</style>
