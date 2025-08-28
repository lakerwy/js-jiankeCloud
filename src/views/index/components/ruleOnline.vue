<template>
	<a-card title="制度归档" :bordered="false">
		<template #extra><a @click="goMore">更多</a></template>
		<div style="max-height: 561px; overflow-y: auto; padding-right: 15px">
			<div v-for="item in tableList">
				<div class="itemTitle" flex="main:justify" @click="goDetail(item.id)">
					<div class="text-16 leading-8">{{ item.title }}</div>
					<div>{{ item.getDate }}</div>
				</div>
			</div>
		</div>
		<!-- <div class="timeline-div">
			<a-table :data-source="tableList" :pagination="false" bordered size="small">
				<a-table-column title="制度标题" data-index="title" width="400px"> </a-table-column>
				<a-table-column title="发布时间" data-index="getDate" :ellipsis="true"> </a-table-column>
			</a-table>
		</div> -->
	</a-card>
</template>

<script setup name="ruleOnline">
	import adminRoleApi from '@/api/info/adminRoleApi'
	import router from '@/router'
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
			size: 20
		}
		const ret = await adminRoleApi.page(params)
		if (ret.code === 200) {
			tableList.value = ret.data.records.map((v) => {
				v.createTime = moment(v.createTime).format('YYYY-MM-DD')
				return v
			})
		}
	}
	// 跳转
	const goMore = () => {
		router.push({ path: '/ruleManage/index' })
	}
	const goDetail = (id) => {
		router.push({
			path: '/ruleOnlineDetail',
			query: {
				id
			}
		})
	}
</script>
<style scoped lang="scss">
	.itemTitle:hover {
		color: var(--primary-color);
		cursor: pointer;
		width: 100%;
	}
	:deep(.ant-card-body) {
		padding-right: 5px;
	}
</style>
