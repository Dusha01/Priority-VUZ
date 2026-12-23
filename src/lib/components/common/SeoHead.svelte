<script lang="ts">
	import { canonicalUrl, SITE_URL } from '$lib/site';

	let {
		title,
		description,
		path
	}: {
		title: string;
		description: string;
		path: string;
	} = $props();

	const url = $derived(canonicalUrl(path));
	const image = `${SITE_URL}/og.png`;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="ru_RU" />
	<meta property="og:site_name" content="Приоритет-2030 — ДВГУПС" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
</svelte:head>
