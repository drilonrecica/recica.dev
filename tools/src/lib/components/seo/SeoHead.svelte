<script lang="ts">
	import { page } from '$app/state';
	import { INDEXING_ENABLED, SITE_ORIGIN } from '#lib/utils/site-indexing.ts';
	import { defaultSocialImagePath, serializeJsonLd, siteName } from '#lib/utils/seo.ts';

	let {
		title = '',
		description = '',
		path = '',
		type = 'website',
		imagePath = defaultSocialImagePath,
		imageAlt = `${siteName} social preview`,
		keywords = [],
		noindex = false,
		robots = 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
		schemas = [],
		omitCanonical = false
	}: {
		title?: string;
		description?: string;
		path?: string;
		type?: string;
		imagePath?: string;
		imageAlt?: string;
		keywords?: string[];
		noindex?: boolean;
		robots?: string;
		schemas?: unknown[];
		omitCanonical?: boolean;
	} = $props();

	const canonicalUrl = $derived(new URL(path || page.url.pathname, SITE_ORIGIN).toString());
	const imageUrl = $derived(imagePath ? new URL(imagePath, SITE_ORIGIN).toString() : '');
	const fullTitle = $derived(title ? `${title} • ${siteName}` : siteName);
	const socialTitle = $derived(title || siteName);
	const resolvedRobots = $derived(
		noindex || !INDEXING_ENABLED ? 'noindex, nofollow, noarchive' : robots
	);
	const serializedSchemas = $derived(schemas.map((schema) => serializeJsonLd(schema)));
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<meta name="robots" content={resolvedRobots} />
	<meta name="googlebot" content={resolvedRobots} />
	{#if !omitCanonical}
		<link rel="canonical" href={canonicalUrl} />
	{/if}
	{#if keywords.length}
		<meta name="keywords" content={keywords.join(', ')} />
	{/if}

	<meta property="og:site_name" content={siteName} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={socialTitle} />
	<meta property="og:description" content={description} />
	{#if !omitCanonical}
		<meta property="og:url" content={canonicalUrl} />
	{/if}

	{#if imageUrl}
		<meta property="og:image" content={imageUrl} />
		<meta property="og:image:alt" content={imageAlt} />
		<meta property="og:image:type" content="image/svg+xml" />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
	{/if}

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={socialTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="author" content="Drilon Recica" />
	<meta name="creator" content="Drilon Recica" />
	<meta name="theme-color" content="#1ec8a5" />
	<meta name="color-scheme" content="light dark" />
	<meta name="mobile-web-app-capable" content="yes" />
	<meta name="apple-mobile-web-app-capable" content="yes" />
	<meta name="apple-mobile-web-app-status-bar-style" content="default" />

	{#if imageUrl}
		<meta name="twitter:image" content={imageUrl} />
		<meta name="twitter:image:alt" content={imageAlt} />
	{/if}

	{#each serializedSchemas as json (json)}
		<!-- prettier-ignore -->
		<script type="application/ld+json">
{json}
		</script>
	{/each}
</svelte:head>
