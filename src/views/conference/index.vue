<template>
	<div class="app-container style-fmt fomt">
		<el-form :model="form" inline size="default">
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>

				<el-button type="primary" @click="toEdit('', 'add')">新增</el-button>

				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border @row-dblclick="(row) => toEdit(row, 'see')">
			<el-table-column label="会议室" prop="name"> </el-table-column>
			<el-table-column label="设备" prop="device"> </el-table-column>
			<el-table-column label="容纳人数" prop="containMax"> </el-table-column>
			<el-table-column label="环境图片" width="160">
				<template #default="scope">
					<!-- <XnNewUpload  :disabled="true" v-model="scope.row.fileId"></XnNewUpload > -->
					<el-image v-if="scope.row.fileId" :src="scope.row.imgUrl"></el-image>
				</template>
			</el-table-column>

			<el-table-column label="操作" width="120">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
						>查看</el-button
					>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>

		<!-- 抽屉 start -->
		<el-drawer v-model="drawer" :with-header="false" :size="1100">
			<div style="padding: 20px 0 0 45px">
				<div>
					<el-button type="primary" class="el-icon-circle-check" @click="save" v-if="actionType !== 'see'">
						保存</el-button
					>
					<el-button type="warning" @click="actionType = 'see'" v-if="actionType !== 'see' && actionType !== ''">
						取消</el-button
					>
					<el-button
						type="primary"
						class="el-icon-circle-check"
						@click="actionType = 'edit'"
						v-show="actionType == 'see'"
					>
						编辑</el-button
					>
					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
				</div>
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>会议室</h2>
					</div>
					<div class="pra-line"></div>
					<el-form ref="vForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell height36">
											<div class="static-content-item">名称</div>
										</td>
										<td>
											<el-input v-model="detail.name" clearable placeholder="请输入名称"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">容纳人数</div>
										</td>
										<td colspan="5">
											<el-input
												v-model="detail.containMax"
												type="number"
												clearable
												placeholder="请输入容纳人数"
											></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell height36">
											<div class="static-content-item">设备</div>
										</td>
										<td colspan="5">
											<el-input v-model="detail.device" clearable placeholder="请输入"></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell height36">
											<div class="static-content-item">环境图片</div>
										</td>
										<td colspan="5">
											<XnNewUpload  v-model="detail.fileId"></XnNewUpload >
											<!-- <XnImgUplpad v-model="detail.fileId" :limitNumber="1" /> -->
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</el-form>
				</div>
			</div>
		</el-drawer>

		<!-- 选择部门 -->
		<deptTree ref="refDeptTree" @setDept="setDept"></deptTree>
	</div>
</template>

<script setup name="conference">
	import router from '@/router'
	import conferenceApi from '@/api/xingz/conferenceApi'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import deptTree from '@/components/DeptTree/index.vue'
	import _ from 'lodash'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import orgApi from '@/api/sys/orgApi'

	const userInfo = tool.data.get('USER_INFO')
	const userDictionary = tool.data.get('userDictionary')
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: '',
		status: '',
		result: ''
	})

	// 查看
	const detail = ref({
		id: null,
		name: '',
		location: '',
		containMax: 0,
		fileId: ''
	})

	// 选择部门
	const deptArray = ref([])
	const refDeptTree = ref()
	function selectDept() {
		nextTick(() => {
			refDeptTree.value.checkedKeys = _.uniq(deptArray.value)
			refDeptTree.value.visibleZhuanfa = true
		})
	}
	function setDept(val) {
		deptArray.value = val
	}

	// 列表
	const baseUrl = import.meta.env.VITE_API_BASEURL
	const tableList = ref()
	const getTableList = async () => {
		let params = {
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		}

		const ret = await conferenceApi.page(params)
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.imgUrl = v.fileId ? `${baseUrl}/api/webapp/dev/file/download?id=${v.fileId}` : ''
				return v
			})
			queryParms.total = ret.data.total
		}
	}

	function reset() {
		form.value = {
			keyWord: ''
		}
		query()
	}

	async function toEdit(info, type) {
		actionType.value = type
		drawer.value = true
		if (type == 'edit' || type == 'see') {
			detail.value = info
		} else {
			detail.value = {}
		}
	}
	async function getDetail(id) {
		const ret = await conferenceApi.detail({ id })

		if (ret.code == 200) {
			detail.value = { ...ret.data }
		}
	}

	async function query() {
		queryParms.page = 1
		getTableList()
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

	// 抽屉部分
	const drawer = ref(false)
	const actionType = ref()

	// 编辑
	const save = async () => {
		const ret =
			actionType.value == 'edit' ? await conferenceApi.edit(detail.value) : await conferenceApi.add(detail.value)
		if (ret.code == 200) {
			Swall('success', '保存成功')
			drawer.value = false
			query()
		}
	}

	onMounted(async () => {
		await query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.red-dot {
		color: red;
		padding-right: 2px;
	}
</style>
