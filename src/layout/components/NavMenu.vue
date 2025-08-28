<template>
	<div v-if="navMenus.length <= 0" style="padding: 20px">
		<a-alert message="无任何菜单" type="info" :closable="false" />
	</div>
	<template v-for="navMenu in navMenus" :key="navMenu">
		<a-menu-item v-if="!hasChildren(navMenu)" :key="navMenu.path">
			<template v-if="navMenu.meta.icon" #icon>
				<component :is="navMenu.meta.icon" />
			</template>
			<a
				v-if="navMenu.meta && navMenu.meta.type === 'link'"
				:href="navMenu.path"
				target="_blank"
				@click.stop="() => {}"
				>{{ navMenu.meta.title }}</a
			>
			<a v-else
				>{{ navMenu.meta.title }}
				<!-- 待办事宜 -->
				<a-badge
					v-if="navMenu.meta.title === '待办事宜'"
					@click="leaveFor('/flw/todoTask')"
					:count="todoCount"
					showZero
					style="margin-left: 10px"
				/>

				<!-- 抄送事宜 -->
				<a-badge
					v-if="navMenu.meta.title === '抄送事宜'"
					@click="leaveFor('/flw/copyTask')"
					:count="readCount"
					showZero
					style="margin-left: 10px"
				/>
			</a>
		</a-menu-item>
		<a-sub-menu v-else :key="navMenu.path" :title="navMenu.meta.title">
			<template v-if="navMenu.meta.icon" #icon>
				<component :is="navMenu.meta.icon" />
			</template>
			<NavMenu :nav-menus="navMenu.children" :todoCount="todoCount" :readCount="readCount"></NavMenu>
		</a-sub-menu>
	</template>
</template>

<script setup>
	import { createVNode } from 'vue'
	import taskApi from '@/api/flw/taskApi'
	import router from '@/router'
	import tool from '@/utils/tool'

	const props = defineProps({
		navMenus: {
			type: Array,
			default: () => []
		},
		todoCount: {
			type: Number,
			default: () => 0
		},
		readCount: {
			type: Number,
			default: () => 0
		}
	})

	const leaveFor = (url) => {
		router.replace({
			path: url,
			query: { t: 't' }
		})
	}
	const hasChildren = (item) => {
		return item.children && !item.children.every((item) => item.meta.hidden)
	}
</script>
