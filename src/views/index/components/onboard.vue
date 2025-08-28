<template>
	<a-card title="入职名单" :bordered="false">
		<template #extra><a @click="goMore">更多</a></template>
		<div class="timeline-div">
			<a-table :data-source="tableList" :pagination="false" bordered>
				<a-table-column title="入职日期" data-index="hireDate"> </a-table-column>
				<a-table-column title="姓名" data-index="emp"> </a-table-column>
				<a-table-column title="手机" data-index="phone"> </a-table-column>
				<a-table-column title="部门" data-index="dept"> </a-table-column>
				<a-table-column title="职位" data-index="position"> </a-table-column>
			</a-table>
		</div>
	</a-card>
</template>

<script setup name="onboard">
	import onboardingApi from '@/api/hr/onboardingApi'
	import router from '@/router'
	import { onMounted } from 'vue'
	import moment from 'moment'
	import tool from '@/utils/tool'

	const userInfo = tool.data.get('USER_INFO')
	const tableList = ref([])

	onMounted(() => {
		// 进来后执行查询
		getList()
	})

	// 查询数据
	const getList = async () => {
		const params = {
			current: 0,
			size: 6
		}
		const ret = await onboardingApi.page(params)
		if (ret.code === 200) {
			tableList.value = ret.data.records.map((item) => {
				item.hireDate = item.hireDate && moment(item.hireDate).format('YYYY-MM-DD')
				return item
			})
		}
	}
	// 跳转
	const goMore = () => {
		router.push({ path: '/hr/onboarding' })
	}
</script>
<style scoped>
	.cms-row {
		display: flex;
		justify-content: space-between;
		margin-top: 6px;
		font-size: 16px;
	}
	.cms-row:hover {
		color: var(--primary-color);
	}
	.cms-title {
		width: 77%;
		cursor: pointer;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>
