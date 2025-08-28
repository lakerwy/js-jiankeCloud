<template>
	<div>
		<div class="content">
			<div class="table">
				<el-table :data="tableList" border>
					<el-table-column label="标题" prop="title " width="300">
						<template #default="scope">
							<a :href="scope.row.url" target="_blank">{{ scope.row.title }}</a>
						</template>
					</el-table-column>
					<el-table-column label="来源" prop="source" width="150"> </el-table-column>
					<el-table-column label="关键词" prop="keyword" width="80"></el-table-column>
					<el-table-column label="日期" prop="date" width="150"></el-table-column>
					<el-table-column label="操作" width="150">
						<template #default="scope">
							<el-button size="small" @click="handleClick(scope.row.id)">查看</el-button>
							<el-button size="small" @click="handleClick(scope.row.id)">删除</el-button>
						</template>
					</el-table-column>
				</el-table>

				<el-pagination
					:total="queryParms.total"
					:page-size="queryParms.size"
					:current-page="queryParms.page"
					layout="total, prev, pager, next, sizes"
					@size-change="
						(e) => {
							paginationObj.sizeChange(e, getData)
						}
					"
					@current-change="
						(e) => {
							paginationObj.currentPageChange(e, getData)
						}
					"
				/>
			</div>
			<div>
				<el-drawer title="Title" show-close v-model="visible" size="1300">
					<detailCom></detailCom>
				</el-drawer>
			</div>
		</div>
	</div>
</template>

<script setup>
	import { ref } from 'vue'
	import { useRouter } from 'vue-router'
	import { paginationClass, tableClass } from './pagination'
	import ctmList from '@/api/yun/hezuo1'
	import detailCom from './detail.vue'
	const router = useRouter()
	const tableList = ref([])
	const detail = ref()
	const visible = ref(false)
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 100
	})
	const paginationObj = new paginationClass(queryParms)
	const tableObj = new tableClass(tableList, queryParms, detail, ctmList)

	function getData() {
		tableObj.getTableList()
	}

	function handleClick(id) {
		visible.value = true
	}
	onMounted(() => {
		tableObj.getTableList()
	})
</script>

<style lang="scss" scoped>
	.content {
		margin: 20px;
		.table {
			width: 50%;
		}
	}
</style>
