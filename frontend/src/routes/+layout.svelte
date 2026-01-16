<script lang="ts">
  import { redirect } from '@sveltejs/kit';

  export const load = async ({ fetch }) => {
    const res = await fetch('http://localhost:3000/auth/me', {
      credentials: 'include'
    });

    // Agar user logged in nahi hai
    if (!res.ok) {
      throw redirect(302, '/login');
    }

    return {};
  };
</script>

   <slot></slot>
