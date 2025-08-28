<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="tableRef.getList()">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="prjMouApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea title="项目承接备忘录" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>项目信息</h4>
				<JkForm>
					<tr>
						<JkFormItem label="项目名称" required>
							<el-select
								value-key="id"
								ref="mySelect"
								clearable
								remote
								filterable
								:remote-method="getProjectPage"
								v-model="formData.prjName"
								style="width: 100%"
								@change="setItems"
								placeholder="请选择"
							>
								<el-option v-for="(item, index) in argList" :key="index" :label="item.name" :value="item"></el-option>
							</el-select>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="申请时间" required>
							<el-input v-model="formData.applyDate" disabled></el-input>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="项目概要" required>
							<el-input type="textarea" :autosize="{ minRows: 2 }" v-model="formData.prjMemo"></el-input>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="项目类型">
							<el-input v-model="formData.prjType" disabled></el-input>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="建设单位" required>
							<el-input v-model="formData.devUnit"></el-input>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="分公司/合作单位">
							<el-radio-group v-model="formData.partnerType" size="small">
								<el-radio label="分公司"> </el-radio>
								<el-radio label="合作单位"> </el-radio>
							</el-radio-group>
						</JkFormItem>
						<JkFormItem label="分公司/合作单位名称">
							<el-select
								v-model="formData.partnerUnit"
								placeholder="请选择或输入"
								filterable
								allow-create
								@change="setDepartmentItems"
							>
								<el-option v-for="item in parList" :key="item.id" :label="item.name" :value="item.name"></el-option>
							</el-select>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="分公司/合作单位联系人">
							<el-input v-model="formData.partnerContact"></el-input>
						</JkFormItem>
						<JkFormItem label="分公司/合作单位联系方式">
							<el-input v-model="formData.partnerTel"></el-input>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="备案摘要" required>
							<el-input type="textarea" :autosize="{ minRows: 2 }" v-model="formData.registMemo"></el-input>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="预估签约合同额" required>
							<a-input-number
								:bordered="false"
								addon-after="万元"
								:controls="false"
								v-model:value="formData.htAmount"
							/>
						</JkFormItem>
						<JkFormItem label="预估投标时间" required>
							<el-date-picker
								type="date"
								v-model="formData.bidDate"
								placeholder="选择日期"
								format="YYYY-MM-DD"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="预估合同签订时间" required>
							<el-date-picker
								type="date"
								v-model="formData.signDate"
								placeholder="选择日期"
								format="YYYY-MM-DD"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="经办部门" required>
							<el-input v-model="formData.deptName" disabled></el-input>
						</JkFormItem>
					</tr>
					<tr>
						<jk-form-item label="申请人单位" required>
							<el-radio-group v-model="formData.applyUnit" size="small">
								<el-radio label="总部"> </el-radio>
								<el-radio label="分公司"> </el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr>
					<tr v-if="formData.applyUnit == '分公司'">
						<jk-form-item label="区域经理" required>
							<el-select v-model="formData.areaManager" placeholder="" clearable>
								<el-option
									v-for="(item, index) in subManager"
									:key="index"
									:label="item.label"
									:value="item.value"
								></el-option>
							</el-select>
						</jk-form-item>
					</tr>
				</JkForm>
				<h4>项目生产内部分工</h4>
				<JkNewTable
					class="tableArea mb-4"
					size="small"
					v-model="formData.itemList"
					:columns="ColumnA"
					isAddColumn
				></JkNewTable>
				<h4>项目承接备忘录-详细说明</h4>
				<JkForm>
					<tr>
						<JkFormItem label="备忘录详细说明" required>
							<el-input type="textarea" :autosize="{ minRows: 5 }" v-model="formData.prjDesc"></el-input>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="分公司/合作人" required>
							<el-input v-model="formData.prjPartner"></el-input>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="附件" required>
							<XnNewUpload
								v-model="formData.prjAttach"
								placeholder="请上传合作人为合作单位员工的证明材料（社保参保证明等）。"
							></XnNewUpload>
						</JkFormItem>
					</tr>
				</JkForm>
				<el-text class="text-[14px]" type="danger">
					注意：<br />
					1.请各位会签人员在评论（必填）中填写会签说明，将自动汇总在打印的电子版中作为备忘录会签说明内容；<br />
					2.本备忘录会签后（审批完成），可打印电子版进行签字，原件由技术质量中心保存，复印件提交资产财务中心留存。
				</el-text>
				<h4 class="mt-4">电子版打印</h4>
				<JkForm>
					<tr>
						<JkFormItem label="项目承接备忘录打印版本">
							<div style="position: relative; min-height: 35px; height: 100%; margin-left: 15px; margin-top: 4px">
								<el-form>
									<el-button type="primary" size="default" v-print="'#printArea'">打印</el-button>
								</el-form>
								<div data-v-efd808c5="" class="text-red-500" style="position: absolute; top: 5px; left: 80px">
									审批完成后，请下载打印版本的项目承接备忘录，线下签字，原件交由技术质量中心，复印件交由资产财务中心。
								</div>
							</div>
						</JkFormItem>
					</tr>
				</JkForm>
			</JkFormArea>
		</el-drawer>
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup lang="jsx">
	import prjMouApi from '@/api/info/prjMouApi'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { processStatusColor, processStatusFmt } from '@/utils/constants'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import projectApi from '@/api/info/projectApi'
	import partnerApi from '@/api/info/partnerApi'
	import {indexPrjMou} from "@/views/flw/customform/projectReporting/contract";
	import moment from "moment";

	const processDetailRef = ref()
	const form = reactive({
		searchKey: ''
		// status: 1
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '项目名称',
			prop: 'prjName'
		},
		{
			label: '建设单位',
			prop: 'devUnit'
		},
		{
			label: '项目类型',
			prop: 'prjType'
		},
		{
			label: '分公司/合作单位名称',
			prop: 'partnerType',
			showOverflowTooltip: true
		},
		{
			label: '分公司/合作单位联系人',
			prop: 'partnerContact'
		},
		{
			label: '分公司/合作单位联系方式',
			prop: 'partnerTel'
		},
		{
			label: '预估签约合同额（含税，万元）',
			prop: 'htAmount'
		},
		{
			label: '预估投标时间',
			prop: 'bidDate'
		},
		{
			label: '预估合同签订时间',
			prop: 'signDate'
		},
		{
			label: '审批状态',
			prop: 'status',
			width: 90,
			render: (h, scope) => {
				return (
					<ElTag type={processStatusColor[scope.row.status] || 'warning'}>
						{processStatusFmt[scope.row.status] || '审核中'}
					</ElTag>
				)
			},
			// excelFmt格式化要导出的数据
			excelFmt: (val) => {
				return processStatusFmt[val] || '审核中'
			}
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')} class="op_button_css">
						查看
					</ElButton>
				)
			}
		}
	])
	function query() {
		tableRef.value.getList()
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.getList(true)
	}
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function add() {
		actionType.value = 'add'
		drawer.value = true
		formData.value.applyDate = moment().format('YYYY-MM-DD HH:mm:ss')
		formData.value.deptName = userInfo.orgName
	}
	async function toEdit(row, type) {
		if (row.processInstanceId) {
			return processDetailRef.value.onOpen({ id: row.processInstanceId })
		}
		let res = await prjMouApi.detail({ id: row.id })
		if (res.code === 200) {
			formData.value = res.data
			if (formData.value.itemList?.length) {
				formData.value.itemList = formData.value.itemList.map((item) => {
					return {
						...item,
						mouType: item.mouType && item.mouType.length ? item.mouType.split(',') : []
					}
				})
			}
		}
		actionType.value = type
		drawer.value = true
	}
	const rules = []
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		if (formDataFmt.itemList?.length) {
			formDataFmt.deptAuditor = Array.from(
				new Set(formData.value.itemList.map((item) => item.deptAuditor).filter(Boolean))
			).join(',')
			formDataFmt.itemList = formDataFmt.itemList.map((item) => {
				return {
					...item,
					mouType: item.mouType && item.mouType.length > 0 ? item.mouType.join(',') : null
				}
			})
		}
		const ret = actionType.value == 'edit' ? await prjMouApi.edit(formDataFmt) : await prjMouApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			drawer.value = false
			actionType.value = 'see'
			query()
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	// -----------------------抽屉部分结束--------------------------
	const subManager = tool.dictList('SUBMANAGER')
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	const allUserList = tool.data.get('allUserList')
	const ColumnA = ref([
		{
			label: '部门名称',
			prop: 'deptName',
			render: (h, scope) => {
				return (
					<el-select
						value-key="id"
						clearable
						filterable
						v-model={scope.row.deptName}
						placeholder="请选择部门"
						onChange={(val) => {
							scope.row.deptName = val.name
							scope.row.deptId = val.id
							scope.row.deptAuditor = val.directorId
							scope.row.deptAuditorName = allUserList.filter((item) => item.id == val.directorId)[0]?.name
						}}>
						{alldeptDictionary.value.map((item) => {
							return <el-option key={item.id} label={item.name} value={item}></el-option>
						})}
					</el-select>
				)
			}
		},
		{
			label: '部门负责人',
			prop: 'deptAuditor',
			render: (h, scope) => {
				return (
					<el-select
						v-model={scope.row.deptAuditor}
						clearable
						filterable
						value-key="id"
						onChange={(val) => {
							scope.row.deptAuditorName = allUserList.filter((item) => item.id == val)[0].name
						}}>
						{allUserList.map((item) => {
							return <el-option key={item.id} label={item.name} value={item.id}></el-option>
						})}
					</el-select>
				)
			}
		},
		{
			label: '承包类型',
			prop: 'mouType',
			width: 200,
			render: (h, scope) => {
				return (
					<el-select multiple clearable v-model={scope.row.mouType}>
						{['勘察', '设计', '测量', '采购', '施工', '其他'].map((item) => {
							return <el-option key={item} label={item} value={item}></el-option>
						})}
					</el-select>
				)
			}
		},
		{
			label: '工作内容',
			prop: 'content',
			render: (h, scope) => {
				return <el-input type="textarea" autosize={{ minRows: 2 }} v-model={scope.row.content}></el-input>
			}
		},
		{
			label: '备注',
			prop: 'memo',
			render: (h, scope) => {
				return <el-input type="textarea" autosize={{ minRows: 2 }} v-model={scope.row.memo}></el-input>
			}
		}
	])
	const argList = ref([])
	async function getProjectPage(query) {
		const ret = await projectApi.pageList({
			current: 1,
			size: 10,
			searchKey: query
		})
		if (ret.code == 200) {
			argList.value = ret.data.records.map((item) => {
				return item
			})
		}
	}
	function setItems(items) {
		formData.value.prjName = items.name
		formData.value.prjId = items.id
		formData.value.prjMemo = items.introduce
		formData.value.prjType = items.type
		formData.value.devUnit = items.project
	}
	const parList = ref([])
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records.filter((v) => v.partnerType == '分公司（注册）' || v.partnerType == '分公司')
		}
	}
	function setDepartmentItems(item) {
		nextTick(() => {
			const temp = parList.value.filter((v) => v.name == item)
			if (temp.length) {
				formData.value.partnerId = temp[0].orgId
			} else {
				formData.value.partnerId = ''
			}
			// formData.value.partnerUnit = item.name
			// formData.value.partnerId = item.orgId
		})
	}
	const userInfo = tool.data.get('USER_INFO')
	onBeforeMount(() => {
		nextTick(() => {
			getProjectPage()
			getPartnerList()
		})
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
