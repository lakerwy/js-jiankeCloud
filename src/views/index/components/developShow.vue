<template>
	<a-card title="研发排期" :bordered="false" style="min-height: 378px">
		<el-table :data="tableList" border :headerCellStyle="{ backgroundColor: '#f5f5f5' }" max-height="350" size="small">
			<el-table-column label="序号" type="index" align="center" width="50"> </el-table-column>
			<el-table-column
				v-for="item in Columuns"
				:label="item.title"
				:prop="item.dataIndex"
				:width="item.width"
				showOverflowTooltip
			>
			</el-table-column>
			<el-table-column label="开发状态" type="index" width="120" align="center">
				<template #default="scope">
					<el-tag :type="statusFmt[scope.row.settlementType]">{{ scope.row.settlementType }}</el-tag>
				</template></el-table-column
			>
		</el-table>
	</a-card>
</template>

<script setup name="carOnline">
	import developApplyApi from '@/api/info/developApplyApi'
	import { processStatus } from '@/utils/constants'
	const tableList = ref([])
	const Columuns = ref([
		{
			title: '需求标题',
			dataIndex: 'applyName',
			width: '220'
		},
		{
			title: '需求部门',
			dataIndex: 'applyDept'
		}
	])
	const statusFmt = {
		审核中: 'info',
		'排期/开发中': 'warning',
		已交付: 'success'
	}
	async function getTableList() {
		const ret = await developApplyApi.page({
			size: 50,
			current: 0
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((item) => {
				if (item.status == processStatus.ACTIVE) {
					item.settlementType = '审核中'
				} else if (!item.settlementType) {
					item.settlementType = '排期/开发中'
				} else {
					item.settlementType = '已交付'
				}
				return item
			})
		}
	}

	onMounted(() => {
		getTableList()
	})
</script>
<style scoped>
	.imgClass:hover {
		transform: scale(1.05);
		cursor: pointer;
	}
</style>
