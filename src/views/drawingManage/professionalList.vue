<template>
	<div class="app-container speciality-container style-fmt fomt">
		<el-form :model="form" label-width="80px" inline>
			<el-form-item>
				<el-input v-model="form.keyWord" clearable placeholder=""></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">搜索</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border :key="Math.random()" @row-dblclick="(row) => toSee(row)">
			<el-table-column label="专业编号" prop="majorNo" width="130"> </el-table-column>
			<el-table-column label="专业名称" prop="majorName" width="200"> </el-table-column>
			<el-table-column label="专业负责人" prop="leaders"></el-table-column>
			<el-table-column label="操作" width="200">
				<template #default="scope">
					<el-button type="primary" @click="toSee(scope.row)" class="op_button_css" size="small">查看</el-button>
					<el-button type="primary" @click="del(scope.row)" class="op_button_css" size="small">删除</el-button>
				</template>
			</el-table-column>
		</el-table>
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>

		<!-- 编辑专业 -->
		<el-drawer :title="title" v-model="isShow" size="30%">
			<el-form label-width="120px" label-position="left" style="margin-top: -20px">
				<el-form-item label="专业类别">
					<el-input v-model="currentDetail.majorName" style="width: 100%"></el-input>
				</el-form-item>
				<el-form-item label="专业负责人" prop="name" class="major-leaders">
					<el-select
						v-model="leaderIds"
						multiple
						placeholder=""
						clearable
						filterable
						value-key="id"
						@change="selectUser"
						style="width: 100%"
					>
						<el-option v-for="item in allUserList" :key="item.id" :label='`${item.name} - ${item.firstOrgName}`' :value="item.id"> </el-option>
					</el-select>
				</el-form-item>
				<div style="text-align: center">
					<el-button class="marginR32" @click="clickCancel">返回</el-button>
					<el-button type="primary" @click="handleEdit">保存</el-button>
				</div>
			</el-form>
		</el-drawer>
	</div>
</template>

<script setup>
	import { getMajorListPage, getMajorDetail, addMajor, updateMajor, deleteMajor } from '@/api/yun/jiaoshen'

	import { ElMessage, ElMessageBox } from 'element-plus'
	import _ from 'lodash'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	// vuex
	import { globalStore } from '@/store'
	const global_store = globalStore()
	// const userdataInfo = ref(tool.data.get('USER_INFO'))
	const allUserList = ref(tool.data.get('allUserList'))
	const userDictionary = ref(tool.data.get('userDictionary'))
	const form = ref({ keyWord: '' })
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	// table 列表
	const tableList = ref()
	const getTableList = async () => {
		const ret = await getMajorListPage({
			majorName: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.leaders = _.map(v.majorleaders, 'userName')
				v.leaderIds = _.map(v.majorleaders, 'userId')

				return v
			})

			// 过滤删除数据
			tableList.value = tableList.value.filter((item) => {
				return item.deleteFlag === 'NOT_DELETE'
			})
			queryParms.total = ret.data.total
		}
	}

	const currentDetail = ref({
		id: 0,
		majorleaders: [],
		majorName: '',
		majorNo: 'ZY'
	})
	const leaderIds = ref(null)

	// 添加专业
	const title = ref('添加专业')
	const isShow = ref(false)
	const isEdit = ref(false)

	function toSee(row) {
		isShow.value = true
		isEdit.value = true
		title.value = '查看专业 - ' + row.majorName
		currentDetail.value = row

		leaderIds.value = row.leaderIds
	}

	// 新增
	async function add() {
		isShow.value = true
		isEdit.value = false
		title.value = '添加专业'
		currentDetail.value = {}
		leaderIds.value = []
	}
	function clickCancel() {
		isShow.value = false
	}
	function selectUser(item) {}

	// 编辑
	async function handleEdit() {
		let leadersTmp = []
		let currentMajorleaders = {}

		// 有校审专业
		if (currentDetail.value && currentDetail.value.majorleaders && currentDetail.value.majorleaders.length) {
			currentMajorleaders = _.groupBy(currentDetail.value.majorleaders, 'userId')
		}

		// 新增
		if (!isEdit.value) {
			currentDetail.value.majorNo = 'ZY'
		}

		// 选择专业负责人
		console.log('leaderIds.value', leaderIds.value)
		leaderIds.value.map((item) => {
			console.log('item', item)
			if (!userDictionary.value[item]) {
				Swall('error', '请删除已离职人员')
				throw new Error('')
			}
			let tmp = {
				majorId: currentDetail.value.id,
				userId: item,
				userName: userDictionary.value[item]?.name
			}
			if (isEdit.value) {
				if (currentMajorleaders && currentMajorleaders[item]) {
					tmp.id = currentMajorleaders[item].id
				} else {
					tmp.id = null
				}
			} else {
				tmp.id = null
			}

			leadersTmp.push(tmp)
		})

		currentDetail.value.majorleaders = leadersTmp

		const ret = isEdit.value ? await updateMajor(currentDetail.value) : await addMajor(currentDetail.value)
		if (ret.code === 200) {
			Swall('success', '操作成功')
			isShow.value = false
			query()
		} else {
			Swall('error', ret.message)
		}
	}
	async function update() {}
	// 删除
	async function del(row) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				let params = [{ id: row.id }]
				const ret = await deleteMajor(params)
				if (ret.code == 200) {
					Swall('success', '操作成功')

					query()
				}
			})
			.catch(() => {})
	}

	// 查询
	function query() {
		queryParms.page = 1
		getTableList()
	}
	function reset() {
		form.value = {
			keyWord: ''
		}
		query()
	}
	function sizeChange(e) {
		queryParms.page = 1
		queryParms.size = e
		getTableList()
	}
	function pageChange(e) {
		queryParms.page = e
		getTableList()
	}

	onMounted(() => {
		nextTick(() => {
			query()
		})
	})
</script>

<style lang="scss" scoped>
	.speciality-container {
		.major-leaders {
			:deep(.el-input__inner) {
				max-height: 100% !important;
			}
		}
	}
</style>
