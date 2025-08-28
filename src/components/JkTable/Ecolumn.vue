<template>
	<el-table-column v-bind="$attrs">
		<template v-if="$attrs.child && $attrs.child.length > 0">
			<Ecolumn v-for="(childColumn, idx) in $attrs.child" :key="idx" v-bind="childColumn"></Ecolumn>
		</template>
	</el-table-column>
</template>

<script setup>
	import Ecolumn from './Ecolumn.vue'
</script>
