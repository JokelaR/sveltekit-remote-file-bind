<script lang="ts">
    import { fileForm } from "#lib/repro.remote";

    let file: FileList | undefined = $state();
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<form {...fileForm}>
    <input {...fileForm.fields.file.as('file')} bind:files={file} />
</form>