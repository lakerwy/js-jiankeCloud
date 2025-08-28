<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="activeName" @tab-click="handleClick">
			<el-tab-pane label="固资信息" name="first">
				<el-form :model="form" inline size="default">
					<el-form-item label="">
						<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
					</el-form-item>
					<el-form-item label="">
						<el-select v-model="form.status" value-key="" placeholder="请选择状态" clearable filterable @change="query">
							<el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value">
							</el-option>
						</el-select>
					</el-form-item>
					<el-form-item>
						<el-button type="primary" @click="query">查询</el-button>
						<el-button type="primary" @click="add">新增</el-button>
						<el-button @click="reset">重置</el-button>
					</el-form-item>
				</el-form>
				<el-table :data="tableList" border style="width: 100%" @row-dblclick="(row) => toEdit(row.id, 'see')">
					<el-table-column label="固资编号" prop="sn"> </el-table-column>
					<el-table-column label="固资类型" prop="eqType"> </el-table-column>
					<el-table-column label="配置信息" prop="configure"> </el-table-column>
					<el-table-column label="采购日期" prop="purchaseDate"> </el-table-column>
					<el-table-column label="采购金额" prop="purchaseAmount"> </el-table-column>
					<el-table-column label="归属部门" prop="dept"> </el-table-column>
					<el-table-column label="使用人" prop="users"> </el-table-column>
					<el-table-column label="状态" prop="status"> </el-table-column>
					<el-table-column label="操作" width="200" fixed="right">
						<template #default="scope">
							<el-button size="small" type="primary" @click="toEdit(scope.row.id, 'see')" class="op_button_css"
								>查看</el-button
							>
							<el-button size="small" type="primary" @click="toChange(scope.row)" class="op_button_css"
								>固资转移</el-button
							>
							<el-button size="small" type="primary" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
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
				<el-drawer v-model="drawer" :with-header="false" :size="600">
					<div style="padding: 10px 0 0 30px">
						<div style="margin-bottom: 10px">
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
							<el-button type="primary" class="el-icon-printer" v-print="'#preview'"> 打印</el-button>
						</div>
						<div id="printArea" style="width: 500px">
							<div flex="main:justify">
								<h2>固资管理</h2>
								<div></div>
							</div>
							<div class="pra-line-default"></div>
							<h4>固定资产登记 Device registration</h4>
							<el-form
								ref="vForm"
								label-position="top"
								label-width="80px"
								size="default"
								:disabled="actionType == 'see'"
							>
								<!-- rowspan="1" colspan="1" -->
								<div class="table-container">
									<table class="table-layout">
										<tbody>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">固资编号</div>
												</td>
												<td colspan="3">
													<el-input type="text" clearable v-model="subInfo.sn"></el-input>
												</td>
												<td class="table-cell">
													<div class="static-content-item">固资类型</div>
												</td>
												<td colspan="3">
													<el-select value-key="" placeholder="" clearable filterable v-model="subInfo.eqType">
														<el-option
															v-for="(item, index) in dictList"
															:key="index"
															:label="item.value"
															:value="item.value"
														></el-option>
													</el-select>
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">配置信息</div>
												</td>
												<td colspan="3">
													<el-input type="text" clearable v-model="subInfo.configure"></el-input>
												</td>
												<td class="table-cell">
													<div class="static-content-item">状态</div>
												</td>
												<td colspan="3">
													<el-select v-model="subInfo.status" placeholder="" clearable filterable style="width: 100%">
														<el-option
															v-for="item in statusOptions"
															:key="item.value"
															:label="item.label"
															:value="item.value"
														>
														</el-option>
													</el-select>
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">采购日期</div>
												</td>
												<td colspan="3">
													<el-date-picker
														type="date"
														v-model="subInfo.purchaseDate"
														placeholder="选择日期"
														style="width: 138px"
														size="default"
														format="YYYY-MM-DD"
														class="time-picker"
														value-format="YYYY-MM-DD"
													></el-date-picker>
												</td>
												<td class="table-cell">
													<div class="static-content-item">采购金额</div>
												</td>
												<td colspan="3">
													<el-input type="text" v-model="subInfo.purchaseAmount">
														<template #suffix>
															<span class="el-input__icon">￥</span>
														</template>
													</el-input>
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">归属部门</div>
												</td>
												<td colspan="4">
													<!--													<el-input v-model="subInfo.dept" disabled placeholder="" size="default" clearable></el-input>-->
													<el-autocomplete
														style="width: 100%"
														v-model="subInfo.dept"
														:fetch-suggestions="(queryString, cb) => querySearch(queryString, cb, alldeptDictionary)"
														value-key="name"
														clearable
														class="inline-input w-50"
														placeholder="请选择部门"
													/>
												</td>
												<!-- 二维码 -->
												<td colspan="3" rowspan="2" style="padding: 1px">
													<vue-qr :text="subInfo.sn" :size="70" :margin="0" />
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">使用人</div>
												</td>
												<td colspan="4">
													<el-autocomplete
														style="width: 100%"
														v-model="subInfo.users"
														:fetch-suggestions="(queryString, cb) => querySearch(queryString, cb, allUserList)"
														value-key="name"
														clearable
														@select="setItems"
														class="inline-input w-50"
														placeholder="请选择使用人"
													/>
												</td>
											</tr>
										</tbody>
									</table>
								</div>
							</el-form>
						</div>
						<h4 style="margin-top: 15px">打印预览 Print Preview</h4>
						<div style="margin: -20px 0px 0 -10px">
							<div id="preview">
								<div class="preview-top" flex="">
									<div class="top-logo"></div>
									<div class="top-card"></div>
								</div>
								<div class="preview-line"></div>

								<div class="preview-bottom" flex="main:justify">
									<div class="item-left">
										<div class="txt">编 号：{{ subInfo.sn }}</div>
										<div class="txt one-line">部 门：{{ subInfo.dept }}</div>
										<div class="txt">配置信息：{{ subInfo.configure }}</div>
										<div class="txt">使用人：{{ subInfo.users }}</div>
										<div class="txt">{{ subInfo.eqType || '类型' }}</div>
										<div class="txt">
											日期：{{ subInfo.purchaseDate && $moment(subInfo.purchaseDate).format('YYYY-MM-DD') }}
										</div>
									</div>
									<div class="item-right">
										<vue-qr :text="subInfo.sn" :size="73" :margin="0" />
									</div>
								</div>
							</div>
						</div>
					</div>
				</el-drawer>
				<el-drawer v-model="changeDrawer" :with-header="false" :size="600">
					<div style="padding: 10px 0 0 30px">
						<div style="margin-bottom: 10px">
							<el-button type="primary" class="el-icon-circle-check" @click="saveChange"> 保存</el-button>
						</div>
						<div id="printArea" style="width: 500px">
							<div flex="main:justify">
								<h2>固资管理</h2>
								<div></div>
							</div>
							<div class="pra-line-default"></div>
							<h4>固定资产转移登记 Equipment transfer registration</h4>
							<el-form ref="vForm" label-position="top" label-width="80px" size="default">
								<!-- rowspan="1" colspan="1" -->
								<div class="table-container">
									<table class="table-layout">
										<tbody>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">固资编号</div>
												</td>
												<td colspan="3">
													<el-input type="text" clearable disabled size="default" v-model="changeInfo.sn"></el-input>
												</td>
												<td class="table-cell">
													<div class="static-content-item">固资类型</div>
												</td>
												<td colspan="3">
													<el-input disabled v-model="changeInfo.eqType" placeholder="" size="default"></el-input>
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">配置信息</div>
												</td>
												<td colspan="7">
													<el-input disabled type="text" clearable v-model="changeInfo.configure"></el-input>
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">采购日期</div>
												</td>
												<td colspan="3">
													<el-date-picker
														disabled
														type="date"
														v-model="changeInfo.purchaseDate"
														placeholder="选择日期"
														style="width: 138px"
														size="default"
														format="YYYY-MM-DD"
														class="time-picker"
														value-format="YYYY-MM-DD"
													></el-date-picker>
												</td>
												<td class="table-cell">
													<div class="static-content-item">采购金额</div>
												</td>
												<td colspan="3">
													<el-input disabled type="text" clearable v-model="changeInfo.purchaseAmount"></el-input>
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">转出部门</div>
												</td>
												<td colspan="7">
													<el-input
														v-model="changeInfo.edept"
														placeholder=""
														size="default"
														clearable
														disabled
													></el-input>
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">原使用人</div>
												</td>
												<td colspan="7">
													<el-input
														v-model="changeInfo.eusers"
														placeholder=""
														size="default"
														clearable
														disabled
													></el-input>
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">转入部门</div>
												</td>
												<td colspan="7">
													<!--													<el-input v-model="changeInfo.dept" size="default" clearable disabled></el-input>-->
													<el-autocomplete
														style="width: 100%"
														v-model="changeInfo.dept"
														:fetch-suggestions="(queryString, cb) => querySearch(queryString, cb, alldeptDictionary)"
														value-key="name"
														clearable
														class="inline-input w-50"
														placeholder="请选择部门"
													/>
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">现使用人</div>
												</td>
												<td colspan="7">
													<el-autocomplete
														style="width: 100%"
														v-model="changeInfo.users"
														:fetch-suggestions="(queryString, cb) => querySearch(queryString, cb, allUserList)"
														value-key="name"
														clearable
														@select="setItems"
														class="inline-input w-50"
														placeholder="请选择使用人"
													/>
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">备注</div>
												</td>
												<td colspan="7">
													<el-input
														placeholder=""
														v-model="changeInfo.notes"
														size="default"
														clearable
														type="textarea"
														:rows="4"
													></el-input>
												</td>
											</tr>
										</tbody>
									</table>
								</div>
							</el-form>
						</div>
					</div>
				</el-drawer>
			</el-tab-pane>
			<el-tab-pane label="转移记录" name="second">
				<transferList ref="transferListRef"></transferList>
			</el-tab-pane>
		</el-tabs>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import vueQr from 'vue-qr/src/packages/vue-qr.vue'
	import equipmentsApi from '@/api/crm/equipmentsApi'
	import equipmenttransApi from '@/api/crm/equipmenttransApi'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import transferList from './transferList.vue'
	import { GetDictByType } from '@/api/jianli'
	import { dictionaryType } from '@/utils/constants'
	import _ from 'lodash'
	import { globalStore, useGlobalStore } from '@/store'
	const globalStorefn = useGlobalStore()
	const store = globalStore()
	const allUserList = ref()
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))

	const activeName = ref('first')
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: '',
		status: ''
	})
	const actionType = ref()
	const tableList = ref()
	async function getTableList() {
		const ret = await equipmentsApi.page({
			searchKey: form.value.keyWord || undefined,
			status: form.value.status,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.status = _.keyBy(statusOptions.value, 'value')[v.status]?.label
				v.purchaseDate = v.purchaseDate && moment(v.purchaseDate).format('YYYY-MM-DD')
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------

	function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await equipmentsApi.delete([
					{
						id
					}
				])
				if (ret.code == 200) {
					Swal({
						icon: 'success',
						text: '操作成功',
						button: false,
						timer: 1000
					})
					this.query()
				}
			})
			.catch(() => {})
	}
	function reset() {
		form.value = {
			keyWord: '',
			status: ''
		}
		query()
	}

	async function toEdit(id, type) {
		actionType.value = type
		drawer.value = true
		await getDetail(id)
	}
	async function toChange(row) {
		resetChangeInfo()
		changeDrawer.value = true
		changeInfo.value.configure = row.configure
		changeInfo.value.eqType = row.eqType
		changeInfo.value.purchaseDate = row.purchaseDate
		changeInfo.value.purchaseAmount = row.purchaseAmount
		changeInfo.value.eqId = row.id
		changeInfo.value.sn = row.sn
		changeInfo.value.eusers = row.users
		changeInfo.value.edept = row.dept
	}
	async function getDetail(id) {
		const ret = await equipmentsApi.detail({ id })
		if (ret.code == 200) {
			subInfo.value = { ...ret.data }
		}
	}
	function query() {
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
	const subInfo = ref({
		sn: '',
		eqType: '',
		configure: '',
		purchaseDate: '',
		purchaseAmount: '',
		dept: '',
		users: ''
	})
	const changeInfo = ref({
		eqId: '',
		eqType: '',
		configure: '',
		purchaseDate: '',
		purchaseAmount: '',
		dept: '',
		edept: '',
		users: '',
		eusers: ''
	})
	const drawer = ref(false)
	const changeDrawer = ref(false)
	const statusOptions = ref([
		{
			value: '1',
			label: '使用中'
		},
		{
			value: '2',
			label: '闲置中'
		},
		{
			value: '3',
			label: '已报废'
		},
		{
			value: '4',
			label: '已变卖'
		},
		{
			value: '5',
			label: '待报废'
		}
	])
	async function add() {
		resetInfo()

		actionType.value = ''
		drawer.value = true
	}
	async function save() {
		const ret =
			actionType.value == 'edit' ? await equipmentsApi.edit(subInfo.value) : await equipmentsApi.add(subInfo.value)
		if (ret.code == 200) {
			await Swal({
				icon: 'success',
				text: '保存成功',
				button: false,
				timer: 1000
			})
			drawer.value = false
			getTableList()
		}
	}
	async function saveChange() {
		const ret = await equipmenttransApi.add(changeInfo.value)
		if (ret.code == 200) {
			await Swal({
				icon: 'success',
				text: '保存成功',
				button: false,
				timer: 1000
			})
			changeDrawer.value = false
			query()
		}
	}
	function resetInfo() {
		Object.keys(subInfo.value).forEach((key) => {
			subInfo.value[key] = ''
			if ((key = 'id')) {
				subInfo.value[key] = undefined
			}
		})
	}
	function resetChangeInfo() {
		Object.keys(changeInfo.value).forEach((key) => {
			changeInfo.value[key] = ''
		})
	}
	async function setDept(item) {
		subInfo.value.dept = ''
		subInfo.value.users = item.name
		changeInfo.value.users = item.name
		subInfo.value.dept = item.firstOrgName
		changeInfo.value.dept = item.firstOrgName
		// if (subInfo.value.users) {
		// 	const ret = await getInfo({ id: item.id })
		// 	if (ret.code == 200) {
		// 		subInfo.value.dept = ret.data.user.deptNameStr
		// 		changeInfo.value.dept = ret.data.user.deptNameStr
		// 	}
		// }
	}
	function setItems(items) {
		subInfo.value.users = items.name
		changeInfo.value.users = items.name
		if (!subInfo.value.dept) subInfo.value.dept = items.firstOrgName
		if (!changeInfo.value.dept) changeInfo.value.dept = items.firstOrgName
	}
	const dictList = ref([])
	async function getAllDicts() {
		const ret = await GetDictByType({ type: dictionaryType.ASSETS })
		if (ret.code !== 200) {
			ElMessage({
				type: 'warning',
				ElMessage: '请求失败'
			})
			return
		}
		dictList.value = ret.data
	}
	const transferListRef = ref()
	function handleClick() {
		transferListRef.value.query()
	}

	import { userAll } from '@/api/webapp'

	async function getAllUser() {
		const ret = await userAll()
		allUserList.value = ret.data
	}
	const querySearch = (queryString, cb, list) => {
		const results = queryString
			? list.filter((v) => v.name.toLowerCase().indexOf(queryString.toLowerCase()) === 0)
			: list
		cb(results)
	}

	onMounted(async () => {
		getAllDicts()
		getAllUser()
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/miniArea.scss';

	.one-line {
		//超出一行省略号
		white-space: nowrap; //禁止换行
		overflow: hidden;
		text-overflow: ellipsis; //...
	}

	#preview {
		width: 220px;
		height: 176px;
		padding: 14px;
		padding-top: 24px;

		.preview-top {
			.top-logo {
				width: 102px;
				height: 26px;
				display: inline-block;
				background-size: 100% 100%;
				background-image: url('../../assets/gz-logo.png');
			}

			.top-card {
				margin: 5px 0px 0 26px;
				width: 66px;
				height: 16px;
				display: inline-block;
				background-size: 100% 100%;
				background-image: url('../../assets/gz-card.png');
			}

			.top-txt {
				display: flex;
				justify-content: center;
				flex-direction: column;
			}
		}

		.preview-line {
			margin: 8px 0 7px 0;
			width: 195px;
			height: 1px;
			background-color: #010101;
		}

		.preview-bottom {
			margin-top: 10px;
			position: relative;

			.item-left {
				font-size: 12px;
				font-family: PingFang SC;
				font-weight: bold;
				color: #000000;

				.txt {
					margin-bottom: 7px;
				}
			}

			.item-right {
				position: absolute;
				transform: translate(120px, 71px);
			}
		}
	}
</style>
