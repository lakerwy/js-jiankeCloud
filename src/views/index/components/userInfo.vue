<template>
	<a-card title="审核信息" :bordered="false">
		<div style="display: flex; justify-content: space-between">
			<!-- <div style="display: flex">
				<a-avatar
					style="width: 72px; height: 72px"
					:src="userInfo.avatar"
					:size="{ xs: 24, sm: 32, md: 40, lg: 64, xl: 80, xxl: 100 }"
				/>
				<div class="snowy-index-card-left-one-username">
					<span style="font-weight: 600; margin: 2px; font-size: 18px">{{ userInfo.name }}</span>
					<span style="color: #6d737b; margin: 2px">{{ userInfo.orgName }} | {{ userInfo.positionName }}</span>
				</div>
			</div> -->
			<div class="workflow" style="margin-left: -18px">
				<el-badge @click="leaveFor('/flw/todoTask')" :value="numTodo" type="danger" class="item">
					<el-button type="warning">待办</el-button>
				</el-badge>
				<el-badge @click="leaveFor('/flw/doneTask')" :value="numDone" type="danger" class="item">
					<el-button type="primary">已办</el-button>
				</el-badge>
				<el-badge @click="leaveFor('/flw/myApply')" :value="numSend" type="danger" class="item">
					<el-button type="info">已发</el-button>
				</el-badge>
				<el-badge @click="leaveFor('/flw/copyTask')" :value="numCopy" type="danger" class="item">
					<el-button>抄送</el-button>
				</el-badge>
			</div>
		</div>
	</a-card>
</template>

<script setup name="userInfo">
	import router from '@/router'
	import dayjs from 'dayjs'
	import { onBeforeUnmount } from 'vue'
	import tool from '@/utils/tool'
	import { getProcessCount } from '@/api/yun/commonApi'
	import { globalStore } from '@/store'
	const userInfo = tool.data.get('USER_INFO')
	const store = globalStore()
	// 流程统计数
	const parameter = {
		current: 1,
		size: 10
	}
	const numTodo = ref(0)
	const numDone = ref(0)
	const numSend = ref(0)
	const numCopy = ref(0)

	const leaveFor = (url = '/') => {
		router.replace({
			path: url
		})
	}
	// YYYY年MM月DD日
	const currentTime = ref(dayjs().format('HH时mm分ss秒'))
	// 运行定时器，一秒获取一次
	const interval = window.setInterval(() => {
		currentTime.value = dayjs().format('HH时mm分ss秒')
	}, 1000)

	onMounted(async () => {
		nextTick(async () => {
			const ret = await getProcessCount()
			if (ret.code === 200) {
				numTodo.value = ret.data.todoCount
				numDone.value = ret.data.doCount
				numSend.value = ret.data.myCount
				numCopy.value = ret.data.readCount
			}
		})
	})
	// 这个界面不在我们视线中的时候，关闭定时器
	onBeforeUnmount(() => {
		window.clearInterval(interval)
	})
</script>

<style scoped>
	.snowy-index-card-left-one-username {
		margin-left: 8px;
		display: flex;
		flex-direction: column;
		/* justify-content: center; */
	}

	.workflow .item {
		margin-left: 25px;
	}
	.weather-text {
		line-height: 0px;
		display: flex;
		justify-content: space-between;
	}
</style>
