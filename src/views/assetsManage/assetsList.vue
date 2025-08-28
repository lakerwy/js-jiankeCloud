<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="activeName" @tab-click="handleClick">
			<el-tab-pane label="固资信息" name="first">
				<el-form :model="form" inline size="default">
					<el-form-item label="">
						<el-input v-model="form.searchKey" placeholder="请输入关键词"></el-input>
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
				<JkNewTable
					ref="tableRef"
					:columns="Columuns"
					:queryApi="equipmentsApi.page"
					:queryParms="form"
					hasPage
				></JkNewTable>
				<el-drawer v-model="drawer" :with-header="false" :size="600">
					<JkFormArea
						title="固资管理"
						size="small"
						type="work"
						:disabled="actionType == 'see'"
						@save="save"
						v-model="actionType"
						:showPrint="false"
					>
						<template #button>
							<el-button type="primary" class="el-icon-printer" v-print="'#preview'"> 打印</el-button>
						</template>
						<h4>固定资产登记 Device registration</h4>
						<jk-form>
							<tr>
								<jk-form-item label="固资编号">
									<el-input type="text" clearable v-model="subInfo.sn"></el-input>
								</jk-form-item>
								<jk-form-item label="固资类型">
									<el-select value-key="" placeholder="" clearable filterable v-model="subInfo.eqType">
										<el-option
											v-for="(item, index) in dictList"
											:key="index"
											:label="item.value"
											:value="item.value"
										></el-option>
									</el-select>
								</jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="配置信息">
									<el-input type="text" clearable v-model="subInfo.configure"></el-input>
								</jk-form-item>
								<jk-form-item label="状态">
									<el-select v-model="subInfo.status" placeholder="" clearable filterable style="width: 100%">
										<el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value">
										</el-option>
									</el-select>
								</jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="采购日期">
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
								</jk-form-item>
								<jk-form-item label="采购金额">
									<el-input type="text" v-model="subInfo.purchaseAmount">
										<template #suffix>
											<span class="el-input__icon">￥</span>
										</template>
									</el-input>
								</jk-form-item>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">归属部门</div>
								</td>
								<td colspan="4">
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
						</jk-form>
						<h4 style="margin-top: 15px">打印预览 Print Preview</h4>
						<div style="margin: -20px 0px 0 -10px">
							<div id="preview">
								<div class="preview-top" flex="">
									<img width="102" src="../../assets/gz-logo.png" alt="" />
									<img class="mt-[5px] ml-[26px]" width="66" height="16" src="../../assets/gz-card.png" alt="" />
									<!--									<div class="top-logo"></div>-->
									<!--									<div class="top-card"></div>-->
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
					</JkFormArea>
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
								<jk-form>
									<tr>
										<jk-form-item label="固资编号">
											<el-input type="text" clearable disabled size="default" v-model="changeInfo.sn"></el-input>
										</jk-form-item>
										<jk-form-item label="固资类型">
											<el-input disabled v-model="changeInfo.eqType" placeholder="" size="default"></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="配置信息">
											<el-input disabled type="text" clearable v-model="changeInfo.configure"></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="采购日期">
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
										</jk-form-item>
										<jk-form-item label="采购金额">
											<el-input disabled type="text" clearable v-model="changeInfo.purchaseAmount"></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="转出部门">
											<el-input v-model="changeInfo.edept" placeholder="" size="default" clearable disabled></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="原使用人">
											<el-input v-model="changeInfo.eusers" placeholder="" size="default" clearable disabled></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="转入部门">
											<el-autocomplete
												style="width: 100%"
												v-model="changeInfo.dept"
												:fetch-suggestions="(queryString, cb) => querySearch(queryString, cb, alldeptDictionary)"
												value-key="name"
												clearable
												class="inline-input w-50"
												placeholder="请选择部门"
											/>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="现使用人">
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
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="备注">
											<el-input
												placeholder=""
												v-model="changeInfo.notes"
												size="default"
												clearable
												type="textarea"
												:rows="4"
											></el-input>
										</jk-form-item>
									</tr>
								</jk-form>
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

<script setup lang="jsx">
	import vueQr from 'vue-qr/src/packages/vue-qr.vue'
	import tool from '@/utils/tool'
	import transferList from './transferList.vue'
	import equipmentsApi from '@/api/crm/equipmentsApi'
	import equipmenttransApi from '@/api/crm/equipmenttransApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import { Swall } from '@/utils/common'
	import { GetDictByType } from '@/api/jianli'
	import { dictionaryType } from '@/utils/constants'
	import { ElMessage } from 'element-plus'
	import { userAll } from '@/api/webapp'

	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	const activeName = ref('first')
	const transferListRef = ref()
	function handleClick() {
		transferListRef.value.query()
	}
	const statusOptions = ref([
		{ value: '1', label: '使用中' },
		{ value: '2', label: '闲置中' },
		{ value: '3', label: '已报废' },
		{ value: '4', label: '已变卖' },
		{ value: '5', label: '待报废' }
	])
	// -----------------------检索部分开始--------------------------
	const tableRef = ref()
	const form = ref({
		searchKey: '',
		status: ''
	})
	const Columuns = ref([
		{
			label: '固资编号',
			prop: 'sn'
		},
		{
			label: '固资类型',
			prop: 'eqType'
		},
		{
			label: '配置信息',
			prop: 'configure'
		},
		{
			label: '采购日期',
			prop: 'purchaseDate',
			formatter: (row) => (row.purchaseDate ? moment(row.purchaseDate).format('YYYY-MM-DD') : '')
		},
		{
			label: '采购金额',
			prop: 'purchaseAmount'
		},
		{
			label: '归属部门',
			prop: 'dept'
		},
		{
			label: '使用人',
			prop: 'users'
		},
		{
			label: '状态',
			prop: 'status',
			formatter: (row) => statusOptions.value.filter((v) => v.value == row?.status)[0].label
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row.id, 'see')}>
							查看
						</ElButton>
						<ElButton size="small" type="primary" onClick={() => toChange(scope.row)}>
							固资转移
						</ElButton>
						<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
							删除
						</ElButton>
					</div>
				)
			}
		}
	])
	const { del } = useDelete(equipmentsApi.delete, query)
	function query() {
		tableRef.value.getList()
	}
	function reset() {
		Object.keys(form.value).forEach((key) => {
			form.value[key] = ''
		})
		nextTick(() => {
			tableRef.value.getList(true)
		})
	}
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const subInfo = ref({
		sn: '',
		eqType: '',
		configure: '',
		purchaseDate: '',
		purchaseAmount: '',
		dept: '',
		users: ''
	})
	const actionType = ref()
	const drawer = ref(false)
	async function add() {
		resetInfo()
		actionType.value = ''
		drawer.value = true
	}
	function toEdit(id, type) {
		actionType.value = type
		drawer.value = true
		getDetail(id)
	}
	async function getDetail(id) {
		const ret = await equipmentsApi.detail({ id })
		if (ret.code == 200) {
			subInfo.value = { ...ret.data }
		}
	}
	function resetInfo() {
		Object.keys(subInfo.value).forEach((key) => {
			subInfo.value[key] = ''
			if (key == 'id') {
				subInfo.value[key] = undefined
			}
		})
	}
	async function save() {
		const ret =
			actionType.value == 'edit' ? await equipmentsApi.edit(subInfo.value) : await equipmentsApi.add(subInfo.value)
		if (ret.code == 200) {
			Swall('success', '保存成功')
			drawer.value = false
			query()
		}
	}
	const querySearch = (queryString, cb, list) => {
		const results = queryString
			? list.filter((v) => v.name.toLowerCase().indexOf(queryString.toLowerCase()) === 0)
			: list
		cb(results)
	}
	// -----------------------抽屉部分结束--------------------------
	// -----------------------抽屉部分2--------------------------
	const changeDrawer = ref(false)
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
	function resetChangeInfo() {
		Object.keys(changeInfo.value).forEach((key) => {
			changeInfo.value[key] = ''
		})
	}
	async function saveChange() {
		const ret = await equipmenttransApi.add(changeInfo.value)
		if (ret.code == 200) {
			Swall('success', '保存成功')
			changeDrawer.value = false
			query()
		}
	}
	// -----------------------抽屉部分2结束--------------------------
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
	const allUserList = ref()
	async function getAllUser() {
		const ret = await userAll()
		allUserList.value = ret.data
	}
	onMounted(async () => {
		getAllDicts()
		getAllUser()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/miniArea.scss';
	#preview {
		width: 220px;
		//height: 176px;
		padding: 14px;
		padding-top: 24px;
		zoom: 0.7;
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
			margin: 7px 0 6px 0;
			width: 192px;
			height: 0px;
			background: #010101;
			border-top: 1px solid #010101;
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
