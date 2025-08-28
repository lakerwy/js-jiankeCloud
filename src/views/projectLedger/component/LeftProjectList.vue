<template>
	<div class="prList">
		<el-input placeholder="搜项目名称" v-model="form.searchKey" @input="getList()" clearable></el-input>
		<ul class="mt-3">
			<li
				v-for="(item, index) in projectList"
				:key="index"
				@click="change(item)"
				:class="activeId === item.id ? 'active' : ''"
			>
				<div class="title">{{ item.bizPrjName }}</div>
				<div class="date">开工时间：{{ item.realStartDate }}</div>
			</li>
		</ul>
	</div>
</template>

<script setup>
	import myProjectApi from '@/api/projectLedger/myProjectApi'

	const form = reactive({
		searchKey: ''
	})
	const activeId = ref()
	const projectList = ref([])
	const emit = defineEmits(['changeItem'])
	function change(item) {
		activeId.value = item.id
		emit('changeItem', item)
	}
	async function getList() {
		let res = await myProjectApi.pageList({
			current: 1,
			size: 10,
			searchKey: form.searchKey
		})
		if (res.code == 200) {
			projectList.value = res.data.records
			change(projectList.value[0])
		}
	}
	onMounted(() => {
		getList()
	})
</script>

<style scoped lang="scss">
	ul,
	li {
		list-style: none;
	}
	.prList {
		width: 281px;
		border-right: 1px solid #f0f0f0;
		padding-right: 18px;
		li {
			height: 92px;
			width: 100%;
			border: 1px solid #f0f0f0;
			margin-bottom: 12px;
			padding: 12px 20px 0 20px;
			cursor: pointer;
			.title {
				color: #333;
				display: -webkit-box; // 必须和下面属性配合使用
				-webkit-box-orient: vertical; // 内容垂直排列
				-webkit-line-clamp: 2; // 限制显示的行数
				overflow: hidden; // 隐藏溢出内容
				text-overflow: ellipsis; // 超出部分显示省略号
				line-height: 1.5; // 可选：设置行高以更精确控制高度
				max-height: calc(1.5em * 2); // 可选：根据字体大小限制最大高度（2 行）
			}
			.date {
				color: #999;
				margin-top: 6px;
			}
		}
		.active {
			background-color: #edf6ff;
			border-color: #acd7ff;
		}
	}
</style>
