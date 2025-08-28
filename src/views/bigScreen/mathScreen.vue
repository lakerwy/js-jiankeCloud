<template>
	<div class="report-onlyoffice">
		<iframe
			id="placeholder"
			:src="`${baseUrl}/onlyoffice?userFileId=1716714597262151682&ot=edit`"
			frameborder="0"
		></iframe>
	</div>
</template>

<script setup>
	const baseUrl = window.location.origin
</script>

<style lang="scss" scoped>
	.report-onlyoffice {
		height: 100%;
		width: 100%;
	}
	#placeholder {
		width: 100%;
		height: calc(100vh - 150px);
	}
</style>
