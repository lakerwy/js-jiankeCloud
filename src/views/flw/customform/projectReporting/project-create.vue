<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>立项申请表</h2>
				<div>
					<div flex="main:justify">
						<div class="top-area">发起人: {{ formData.applyUser || '--' }}</div>
						<div class="top-area">发起日期: {{ formData.applyTime || '--' }}</div>
						<div class="top-area">项目编号:{{ formData.sn || '--' }}</div>
					</div>
				</div>
			</div>

			<div class="pra-line"></div>
			<h4>基本信息 Basic Information</h4>
			<el-form ref="vForm" label-position="top" label-width="80px" size="large" :disabled="isDisabled">
				<!-- rowspan="1" colspan="1" -->
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">关联信息</div>
								</td>
								<td colspan="5">
									<el-select
										value-key="id"
										placeholder=""
										clearable
										filterable
										v-model="formData.chance"
										@change="setItems"
									>
										<el-option
											v-for="(item, index) in chanceList"
											:key="index"
											:label="item.entryName"
											:value="item"
										></el-option>
									</el-select>
								</td>
								<td class="table-cell">
									<div class="static-content-item">信息编号</div>
								</td>
								<td colspan="2">
									<el-input type="text" clearable v-model="formData.infoNo" disabled></el-input>
								</td>
							</tr>
							<tr>
								<jk-form-item label="所属单位" required>
									<el-select v-model="formData.unit" placeholder="" clearable>
										<el-option value="建科国际"></el-option>
										<el-option value="建科工程"></el-option> </el-select
								></jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="立项主体" required colspan="5">
									<el-radio-group v-model="formData.isHead" size="small" style="margin-left: 10px">
										<el-radio label="1">总部</el-radio>
										<el-radio label="2">分公司</el-radio>
										<el-radio label="3">其他</el-radio>
									</el-radio-group>
								</jk-form-item>

								<jk-form-item label="项目来源" required>
									<el-select v-model="formData.head" placeholder="" clearable>
										<el-option
											v-for="item in headOptions"
											:key="item.value"
											:label="item.label"
											:value="item.label"
										></el-option> </el-select
								></jk-form-item>
							</tr>

							<tr>
								<jk-form-item label="项目名称" required colspan="5">
									<el-input type="text" clearable v-model.trim="formData.name"></el-input
								></jk-form-item>
								<!-- <td class="table-cell">
									<div class="static-content-item required">项目名称</div>
								</td>
								<td colspan="5">
									<el-input type="text" clearable v-model.trim="formData.name"></el-input>
								</td> -->
								<td class="table-cell">
									<div class="static-content-item">立项编号</div>
								</td>
								<!-- :disabled="props.buttonInfo.length == 0" -->
								<td colspan="2">
									<el-input type="text" clearable v-model="formData.projectSn"></el-input>
								</td>
							</tr>
							<tr>
								<jk-form-item label="行业分类" required>
									<el-cascader
										style="width: 100%"
										:props="{ value: 'name', label: 'name' }"
										v-model="formData.industryClassification"
										:options="industryOtions"
								/></jk-form-item>
							</tr>

							<tr>
								<jk-form-item label="是否EPC" required>
									<el-select clearable v-model="formData.isEpc" @change="resetType">
										<el-option label="是" value="1"></el-option>
										<el-option label="否" value="2"></el-option> </el-select
								></jk-form-item>

								<jk-form-item label="是否牵头" required>
									<el-select clearable v-model="formData.isLead" :disabled="formData.isEpc != isEpcType.YES">
										<el-option label="是" value="1"></el-option>
										<el-option label="否" value="2"></el-option> </el-select
								></jk-form-item>

								<jk-form-item label="是否EPC+F" required>
									<el-select clearable v-model="formData.isEpcf" :disabled="formData.isEpc != isEpcType.YES">
										<el-option label="是" value="1"></el-option>
										<el-option label="否" value="2"></el-option> </el-select
								></jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="项目类型" required>
									<el-select v-model="formData.type" placeholder="" multiple>
										<el-option
											v-for="item in projectOptions"
											:key="item.value"
											:label="item.label"
											:value="item.label"
										></el-option>
									</el-select>
								</jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="招标网址" required colspan="5">
									<el-input type="text" v-model="formData.scale" placeholder="请填写 无/网址">
										<template #append>
											<div @click="openUrl" style="padding-right: 12px; cursor: pointer">
												<el-icon><Promotion /></el-icon>
											</div>
										</template> </el-input
								></jk-form-item>

								<jk-form-item label="投资额" required colspan="1">
									<a-input-number
										:bordered="false"
										addon-after="万元"
										:controls="false"
										v-model:value="formData.investment"
										:disabled="isDisabled"
									/>
								</jk-form-item>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">是否联合体</div>
								</td>
								<td colspan="2">
									<el-radio-group v-model="formData.isConsortium" size="small">
										<el-radio label="1">是</el-radio>
										<el-radio label="2">否</el-radio>
									</el-radio-group>
								</td>
								<td class="table-cell">
									<div class="static-content-item">是否协同</div>
								</td>
								<td colspan="2">
									<el-radio-group v-model="formData.isCooperate" size="small">
										<el-radio label="1">是</el-radio>
										<el-radio label="2">否</el-radio>
									</el-radio-group>
								</td>
								<td class="table-cell">
									<div class="static-content-item">协同部门</div>
								</td>
								<td colspan="2">
									<el-input type="text" clearable v-model="formData.cooperateDept"></el-input>
								</td>
							</tr>

							<tr>
								<jk-form-item label="是否为重大项目" required colspan="5">
									<el-radio-group v-model="formData.isVital" size="small">
										<el-radio label="是">是</el-radio>
										<el-radio label="否">否</el-radio>
									</el-radio-group>
								</jk-form-item>
								<jk-form-item label="项目技术负责人" :required="formData.isVital == '是'">
									<el-select
										value-key="id"
										clearable
										filterable
										v-model="formData.projectTechHeader"
										allow-create
										placeholder="请选择或输入"
										@change="
											(val) => {
												formData.projectTechHeader = val?.name || val
												formData.projectTechHeaderId = val?.id || null
											}
										"
									>
										<el-option
											v-for="item in allUserList"
											:key="item.id"
											:label="`${item.name} - ${item.firstOrgName}`"
											:value="item"
										></el-option>
									</el-select>
								</jk-form-item>
							</tr>

							<tr>
								<jk-form-item label="建设地点" required>
									<el-cascader
										clearable
										style="width: 100%"
										:options="pcTextArrFmt"
										v-model="formData.location"
									></el-cascader>
								</jk-form-item>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">项目地址</div>
								</td>
								<td colspan="7">
									<el-input type="text" clearable v-model="formData.projectAddress"></el-input>
								</td>
							</tr>

							<tr v-if="formData.isHead == isHeadType.MAIN">
								<td class="table-cell requiredFixed">
									<div class="static-content-item">项目属性</div>
								</td>
								<td colspan="7">
									<el-select clearable v-model="formData.source">
										<el-option value="自营"></el-option>
										<el-option value="自营+合作"></el-option>
									</el-select>
								</td>
							</tr>
							<tr v-if="formData.isHead != isHeadType.MAIN">
								<td class="table-cell requiredFixed">
									<div class="static-content-item">所属大区</div>
								</td>
								<td colspan="7">
									<el-select v-model="formData.region" placeholder="">
										<el-option
											v-for="item in regionOptions"
											:key="item.value"
											:label="item.label"
											:value="item.label"
										></el-option>
									</el-select>
								</td>
							</tr>

							<tr v-if="formData.isHead != isHeadType.MAIN">
								<jk-form-td label="所在地区域经理" colspan="7" requiredFixed>
									<el-select
										v-model="formData.regionalManager"
										@change="
											(v) => {
												formData.regionalManager = v.label
												formData.regionalManagerId = v.value
											}
										"
										placeholder="请选择"
									>
										<el-option
											v-for="item in subManager"
											:key="item.value"
											:label="item.label"
											:value="item"
										></el-option>
									</el-select>
								</jk-form-td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">项目介绍</div>
								</td>
								<td colspan="7">
									<el-input v-model="formData.introduce" type="textarea" :rows="10" placeholder="" clearable></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">
										标前协议<br />
										招标文件 <br />立项申请表<br />联合体协议 <br />
										中标通知书
									</div>
								</td>
								<td colspan="7">
									<XnNewUpload v-model="formData.attachment"></XnNewUpload>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<h4>投标信息 Tender Information</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">开标日期</div>
								</td>
								<td colspan="2">
									<el-date-picker
										type="date"
										v-model="formData.startDate"
										placeholder="选择日期"
										size="large"
										class="time-picker"
										style="width: 100%"
										value-format="YYYY-MM-DD"
									></el-date-picker>
								</td>
								<td class="table-cell">
									<div class="static-content-item pl-2" :class="formData.isMain == 1 ? 'required' : ''">项目负责人</div>
								</td>

								<td colspan="2">
									<el-form>
										<el-input
											type="text"
											clearable
											v-model="formData.projectHeader"
											:disabled="props.buttonInfo.length == 0"
										></el-input
									></el-form>
								</td>
								<jk-form-item label="合作方责任人" :required="formData.isHead != isHeadType.MAIN"
									><el-input type="text" clearable v-model="formData.leader"></el-input
								></jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="责任部门" required>
									<el-select
										value-key="id"
										placeholder=""
										clearable
										filterable
										v-model="formData.dept"
										@change="setDeptItem"
									>
										<el-option
											v-for="item in deptOptions"
											:key="item.id"
											:label="item.name"
											:value="item"
										></el-option> </el-select
								></jk-form-item>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item" :class="formData.isHead == isHeadType.UNMAIN ? 'required' : ''">
										我方负责人
									</div>
								</td>
								<td>
									<el-select
										value-key="id"
										filterable
										v-model="formData.areaLeader"
										placeholder=""
										clearable
										@change="setAreaLeaderItem"
									>
										<el-option
											v-for="item in areaLeaderOptions"
											:key="item.id"
											:label="item.name"
											:value="item"
										></el-option>
									</el-select>
								</td>

								<jk-form-item label="是否主投" required>
									<el-select v-model="formData.isMain" placeholder="">
										<el-option
											:label="formData.isHead == isHeadType.UNMAIN ? '分公司、零星主投' : '主投'"
											value="1"
										></el-option>
										<el-option label="其他" value="2"></el-option> </el-select
								></jk-form-item>

								<jk-form-item label="投标保证金" required
									><el-input type="text" v-model="formData.bond">
										<template #append> 万元 </template></el-input
									></jk-form-item
								>

								<jk-form-item label="投标限价" required>
									<a-input-number
										:bordered="false"
										addon-after="万元"
										:controls="false"
										v-model:value="formData.priceLimit"
										:disabled="isDisabled"
								/></jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="投标专员" required>
									<el-select v-model="formData.bidManger" placeholder="" clearable @change="setbidMangerItem">
										<el-option
											v-for="item in bidMangerOptions"
											:key="item.value"
											:label="item.label"
											:value="item"
										></el-option> </el-select
								></jk-form-item>

								<td class="table-cell">
									<div class="static-content-item">招标代理机构</div>
								</td>
								<td>
									<el-input clearable resize="none" v-model="formData.biddingAgenct"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">联系人</div>
								</td>
								<td>
									<el-input clearable resize="none" v-model="formData.biddingHeader"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">联系电话</div>
								</td>
								<td>
									<el-input clearable resize="none" v-model="formData.biddingPhone"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">建设单位</div>
								</td>
								<td colspan="3">
									<el-input clearable resize="none" v-model="formData.project"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">联系人</div>
								</td>
								<td>
									<el-input clearable resize="none" v-model="formData.projectContacts"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">联系电话</div>
								</td>
								<td>
									<el-input clearable resize="none" v-model="formData.projectPhone"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">设计单位</div>
								</td>
								<td colspan="3">
									<el-input clearable resize="none" v-model="formData.designUnit"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">监理单位</div>
								</td>
								<td colspan="3">
									<el-input clearable resize="none" v-model="formData.controlUnit"></el-input>
								</td>
							</tr>

							<tr v-if="!formData.devDept?.length && isDisabled">
								<jk-form-item label="经营部门" popTitle="合同签订部门" required>
									<el-select value-key="id" clearable filterable multiple v-model="formData.manageDept">
										<el-option
											v-for="item in deptOptions"
											:key="item.id"
											:label="item.name"
											:value="item.name"
										></el-option> </el-select
								></jk-form-item>
							</tr>
						</tbody>
					</table>
				</div>

				<!-- 项目开拓部门 -->
				<JkDynamicTable
					v-if="!isDisabled || formData.devDept?.length"
					v-model="formData.devDept"
					isSaveOne
					:idFlag="false"
					:isSerial="false"
				>
					<el-table-column label="项目开拓部门" labelClassName="labelRequired">
						<template #default="scope">
							<el-select
								v-model="scope.row.name"
								value-key="id"
								filterable
								@change="
									(val) => {
										;(scope.row.name = val.name),
											(scope.row.directorId = val.directorId),
											(scope.row.directorName = userDictionary[val.directorId]?.name)
									}
								"
								placeholder="请选择"
							>
								<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item"></el-option>
							</el-select>
						</template>
					</el-table-column>
					<el-table-column label="部门负责人" width="200">
						<template #default="scope">
							<el-input
								disabled
								:placeholder="isDisabled ? '  / ' : '自动带出'"
								v-model="scope.row.directorName"
							></el-input>
						</template>
					</el-table-column>
					<el-table-column label="占比(%)" width="200" labelClassName="labelRequired">
						<template #default="scope">
							<el-input-number v-model="scope.row.ratio" :min="1" :max="100" :controls="false" placeholder="请输入">
							</el-input-number>
						</template>
					</el-table-column>
				</JkDynamicTable>

				<div v-if="formData.isHead == isHeadType.MAIN">
					<h4>分包计划（含经营） Subcontract Plan</h4>
					<div class="table-container">
						<table class="table-layout">
							<tbody>
								<tr>
									<jk-form-item label="计划详情">
										<el-input type="textarea" :rows="4" clearable resize="none" v-model="formData.note"></el-input>
									</jk-form-item>
								</tr>
								<tr>
									<td class="table-cell">
										<div class="static-content-item">计划附件</div>
									</td>
									<td colspan="7">
										<XnNewUpload v-model="formData.subAttachment"></XnNewUpload>
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>

				<div v-if="formData.isHead == isHeadType.OTHER">
					<h4>合作引进人信息 Cooperation Information</h4>
					<div class="table-container">
						<table class="table-layout">
							<tbody>
								<tr>
									<jk-form-item label="引进人姓名" required>
										<el-input type="text" clearable v-model="formData.userName"></el-input>
									</jk-form-item>
									<jk-form-item label="引进人部门" required>
										<el-select placeholder="" clearable filterable v-model="formData.deptName">
											<el-option
												v-for="item in deptOptions"
												:key="item.id"
												:label="item.name"
												:value="item.name"
											></el-option>
										</el-select>
									</jk-form-item>
								</tr>
							</tbody>
						</table>
					</div>
				</div>

				<h4>项目成员</h4>
				<JkNewTable
					class="tableArea mb-4"
					size="small"
					v-model="formData.memberJson"
					:columns="ColumnA"
					isAddColumn
				></JkNewTable>
			</el-form>
		</div>
	</div>
</template>

<script setup lang="jsx">
	import { pcTextArr } from 'element-china-area-data'
	import projectApi from '@/api/info/projectApi'
	import infoApi from '@/api/info/infoApi'
	import tool from '@/utils/tool'
	import partnerApi from '@/api/info/partnerApi'
	import { isHeadType, isEpcType, roleNameType } from '@/utils/constants'
	import processApi from '@/api/flw/processApi'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Promotion, Search } from '@element-plus/icons-vue'
	import Swal from 'sweetalert'
	import { Swall } from '@/utils/common'
	import { indexProjectApplication } from './contract'
	import _ from 'lodash'
	import { processCopy } from '@/utils/index'

	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	const regionOptions = tool.dictList('REGION')
	const projectOptions = tool.dictList('PROJECTTYPE')
	const industryOtions = tool.dictTypeList('INDUSTRY')
	const userDictionary = tool.data.get('userDictionary')
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	// 分公司区域经理
	const subManager = tool.dictList('SUBMANAGER')

	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------

	const pcTextArrFmt = ref()
	const formData = ref({})
	const formDataFmt = ref({})
	const allUserList = tool.data.get('allUserList')
	const areaLeaderOptions = _.filter(allUserList, ['category', 'DEPT'])

	const bidMangerOptions = ref(tool.dictList('BIDMANGER'))
	const headOptions = ref(tool.dictList('PROJECTCOME'))

	// 一些数字字典
	const isEpcDict = { 1: '是', 2: '否' }
	const isLeadDict = { 1: '是', 2: '否' }
	const isEpcfDict = { 1: '是', 2: '否' }
	const isConsortiumDict = { 1: '是', 2: '否' }
	const isCooperateDict = { 1: '是', 2: '否' }
	const isMainDict = { 1: formData.value.isHead == isHeadType.UNMAIN ? '分公司、零星主投' : '主投', 2: '其他' }
	function resetType() {
		nextTick(() => {
			formData.value.type = []
		})
	}
	const chanceList = ref([])
	async function getChanceList() {
		const ret = await infoApi.page({
			size: 999,
			current: 0
		})
		chanceList.value = ret.data.records
	}
	function setItems(item) {
		nextTick(() => {
			formData.value.name = item.entryName
			formData.value.chanceId = item.sn
			formData.value.chance = item.entryName
			formData.value.infoNo = item.sn
			formData.value.approvalNo = item.id
			formData.value.scale = item.scale
			formData.value.investment = item.investment
			formData.value.location = item.location
			formData.value.projectAddress = item.projectAddress
			formData.value.isConsortium = item.isConsortium
			formData.value.isCooperate = item.isCooperate
			formData.value.cooperateDept = item.dept
		})
	}
	function setAreaLeaderItem(item) {
		nextTick(() => {
			formData.value.areaLeaderId = item.id
			formData.value.areaLeader = item.name
		})
	}
	function setbidMangerItem(item) {
		nextTick(() => {
			formData.value.bidMangerId = item.value
			formData.value.bidManger = item.label
		})
	}
	const parList = ref([])
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records
		}
	}

	function openUrl() {
		if (formData.value.scale?.includes('http')) {
			window.open(formData.value.scale)
		} else {
			Swall('error', '请确认网址是否正确')
		}
	}
	// ------------------------------------------------------业务固定模板结束-------------------------------------------------------
	// ------------------------------------------------------流程固定模板开始-------------------------------------------------------
	const props = defineProps({
		value: {
			type: Object,
			default: () => {}
		},
		buttonInfo: {
			type: Array,
			default: () => []
		},
		rowData: {
			type: Object,
			default: () => {}
		}
	})

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = { ...newVal }
					console.log('formData.value', formData.value)
					// isHead 会存在数值类型
					formData.value.isHead = String(newVal?.isHead)

					formData.value.type =
						formData.value.type && formData.value.type.length > 0 ? formData.value?.type?.split(',') : null
					formData.value.location =
						formData.value.location && formData.value.location.length > 0 ? formData.value?.location?.split(',') : null
					formData.value.industryClassification =
						formData.value.industryClassification && formData.value.industryClassification.length > 0
							? formData.value?.industryClassification?.split(',')
							: null
					formData.value.manageDept = formData.value.manageDept?.length ? formData.value?.manageDept?.split(',') : null

					// formData.value.devDept = formData.value.devDept?.length ? JSON.parse(formData.value?.devDept) : null
					let tempArr = ['isEpc', 'isLead', 'isEpcf', 'isMain']
					tempArr.forEach((item) => {
						if (formData.value[item]) formData.value[item] = String(formData.value[item])
					})
				})
			}
		},
		{ immediate: true, deep: true }
	)
	const typeOptions = ref([])
	watch(
		() => formData.value.isEpc,
		(newVal, oldVal) => {
			nextTick(() => {
				if (newVal == isEpcType.NO) {
					formData.value.isLead = isEpcType.NO
					formData.value.isEpcf = isEpcType.NO
				}
				typeOptions.value =
					newVal == isEpcType.YES ? tool.dictList('PROJECTCLASS') : tool.dictList('PROJECTCLASS-noEPC')
			})
		},
		{ deep: true, immediate: true }
	)

	//增加或者修改业务表:新增时为isDisabled：false，修改时isDisabled：true
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value

			const ret = isDisabled.value ? await projectApi.edit(formDataFmt.value) : await projectApi.add(formDataFmt.value)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		formData.value = JSON.parse(data)
	}

	//立项查找是否有重复的
	function handleCheck() {
		return new Promise(async (resolve, reject) => {
			try {
				if (!isDisabled.value && formData.value.name) {
					const paramsActive = {
						variableValueKey: 'name',
						variableValue: formData.value.name,
						stateCode: 'ACTIVE'
					}

					const paramsCompleted = {
						variableValueKey: 'name',
						variableValue: formData.value.name,
						stateCode: 'COMPLETED'
					}

					await Promise.all([
						processApi.processMonitorPage(paramsActive),
						processApi.processMonitorPage(paramsCompleted)
					]).then(([retActive, retCompleted]) => {
						if (retActive.total > 0 || retCompleted.total > 0) {
							Swall('error', `该项目已经申请过立项,不能提交`)
							throw new Error('校验失败')
						}
					})
				}
				resolve()
			} catch (error) {
				reject(error)
			}
		})
	}

	// checkNameLike 弹框

	const dialogRef = ref()
	const dialogResolve = ref(null)
	const visibleProjects = ref(false)
	const projectList = ref([])

	function handleNameCancel() {
		visibleProjects.value = false
		dialogResolve.value(false)
	}
	function handleNameConfirm() {
		visibleProjects.value = false
		dialogResolve.value(true)
	}
	function handleNameLike() {
		try {
		} catch (error) {
			console.log(error)
		}
	}
	function setDeptItem(item) {
		nextTick(() => {
			formData.value.dept = item.name
			formData.value._deptId = item.id
		})
	}

	// 数据提交，此方法提供给工作流界面使用
	const getData = () => {
		return new Promise((resolve, reject) => {
			try {
				submitApi().then((value) => {
					resolve(value)
				})
			} catch (error) {
				reject(error)
			}
		})
	}
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			// 这里调用自己的api接口，完了成功后记得resolve()
			if (!isDisabled.value) {
				tool.checkRequired(
					[
						// { label: '经营部门', prop: 'manageDept' },
						{ label: '是否为重大项目', prop: 'isVital' }
					],
					formData.value
				)

				// 发起时 所在地区域经理
				if (formData.value.isHead != isHeadType.MAIN) {
					tool.checkRequired([{ label: '所在地区域经理', prop: 'regionalManagerId' }], formData.value)
				}

				// 项目开发部门
				if (!formData.value.devDept?.length) return Swall('error', '请选择项目开拓部门')
				const rationSum = _.sumBy(formData.value.devDept, 'ratio')
				if (rationSum != 100) return Swall('error', '项目开拓部门占比，需要合计为100%')

				formData.value.manageDept = _.map(formData.value.devDept, 'name')?.join(',')
				// 去掉空数组
				const ids = _.compact(_.map(formData.value.devDept, 'directorId'))
				formData.value.pioneerOx = ids?.join(',')

				// 手机端显示
				formData.value.isEpcText = isEpcDict[formData.value.isEpc] || ''
				formData.value.isLeadText = isLeadDict[formData.value.isLead] || ''
				formData.value.isEpcfText = isEpcfDict[formData.value.isEpcf] || ''
				formData.value.isConsortiumText = isConsortiumDict[formData.value.isConsortium] || ''
				formData.value.isCooperateText = isCooperateDict[formData.value.isCooperate] || ''
				formData.value.isMainText = isMainDict[formData.value.isMain] || ''
			}

			tool.checkRequired(
				['isHead', 'unit', 'name', 'bidManger', 'head', 'isMain', 'priceLimit', 'investment', 'type'],
				formData.value
			)
			if (formData.value.isHead == isHeadType.UNMAIN) {
				tool.checkRequired(['areaLeader', 'bidManger', 'scale', 'region'], formData.value)
			} else if (formData.value.isHead == isHeadType.MAIN) {
				tool.checkRequired(['source'], formData.value)
			}
			if (formData.value.isHead == isHeadType.OTHER) {
				tool.checkRequired(['userName', 'deptName', 'leader'], formData.value)
			}
			if (formData.value.isHead != isHeadType.MAIN) {
				tool.checkRequired(['leader'], formData.value)
			}
			if (formData.value.isMain == 1) tool.checkRequired(['projectHeader'], formData.value)

			if (formData.value.isVital == '是') tool.checkRequired(['projectTechHeader'], formData.value)
			formDataFmt.value = { ...formData.value }
			formDataFmt.value.type = formData.value?.type?.length > 0 ? formData.value.type?.join(',') : null
			formDataFmt.value.location = formData.value.location?.length > 0 ? formData.value.location?.join(',') : null
			formDataFmt.value.industryClassification =
				formData.value.industryClassification?.length > 0 ? formData.value.industryClassification?.join(',') : null

			// 项目开拓部门
			formDataFmt.value.devDept = formData.value?.devDept?.length ? JSON.stringify(formData.value?.devDept) : null
			if (formData.value?.devDept?.length) {
				formDataFmt.value.manageDept = _.map(formData.value.devDept, 'name')?.join(',')
			} else {
				formDataFmt.value.manageDept = formData.value.manageDept?.length ? formData.value.manageDept.join(',') : null
			}
			if (formData.value.memberJson?.length) {
				formDataFmt.value.memberJson = JSON.stringify(formData.value.memberJson)
			}

			// 实际情况下这里会被统一网络请求给过滤，能到这肯定是能行的
			// 立项重名，不能提交
			if (!isDisabled.value && formData.value.status != 1) {
				await handleCheck()
			}

			// checkName
			const ret = await projectApi.checkNameLike({
				name: formData.value.name,
				id: formData.value.id || undefined
			})

			if (ret.code == 200) {
				projectList.value = ret.data

				let tableHtml =
					'<table class="projects-table-list" border="1"><thead><tr><th class="order">序号</th><th class="sn">流水号</th> <th class="name">名称</th></tr></thead><tbody>'
				if (projectList.value?.length) {
					projectList.value.forEach((item, index) => {
						tableHtml += `<tr><td>${index + 1}</td><td>${item.sn}</td><td>${item.name}</td></tr>`
					})

					tableHtml += '</tbody></table>'

					ElMessageBox.alert(tableHtml, '存在如下名称相似的项目，请确认是否仍要提交？', {
						showCancelButton: true,
						confirmButtonText: '确定',
						cancelButtonText: '取消',
						dangerouslyUseHTMLString: true,
						customStyle: {
							'--el-messagebox-width': '800px'
						}
					})
						.then((value) => {
							resolve(formDataFmt.value)
						})
						.catch((error) => {
							Swall('warning', '取消操作')
							throw new Error('取消')
						})
				} else {
					resolve(formDataFmt.value)
				}
			} else {
				// 审批
				if (isDisabled.value) {
					Swal({
						icon: 'warning',
						title: `立项疑似重复`,
						text: `立项中疑似已存在相似或完全重复的项目：\n ${ret.msg} \n 请仔细检查!`,
						button: '确认'
					}).then(function () {
						resolve(formDataFmt.value)
					})
				} else {
					// 发起

					if (formData.value.status != 1) {
						Swal({
							icon: 'warning',
							title: `立项疑似重复`,
							text: `立项中疑似已存在相似或完全重复的项目：\n${ret.msg} \n 请仔细检查!`,
							buttons: ['取消发起', '确认发起']
						}).then(function (value) {
							if (value) {
								resolve(formDataFmt.value)
							} else {
								throw new Error('取消发起')
							}
						})
					} else {
						// 流程通过后编辑
						resolve(formDataFmt.value)
					}
				}
			}
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}

	onBeforeMount(async () => {
		nextTick(async () => {
			formData.value.indexDetailOption = indexProjectApplication
			await getChanceList()
			await getPartnerList()
			pcTextArrFmt.value = [...pcTextArr]
			pcTextArrFmt.value.push({ label: '其他', value: '其他' })
		})
	})
	const ColumnA = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center'
		},
		{
			label: '姓名',
			prop: 'userName',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-select
						v-model={scope.row.userName}
						placeholder=""
						clearable
						filterable
						style="width: 100%"
						value-key="id"
						onChange={(val) => {
							scope.row.userName = val.name
							scope.row.userId = val.id
							scope.row.phone = val.phone
							scope.row.orgName = val.firstOrgName
							scope.row.orgId = val.firstOrgId
						}}>
						{allUserList.map((item) => {
							return <el-option key={item.id} label={item.name} value={item}></el-option>
						})}
					</el-select>
				)
			}
		},
		{
			label: '担任角色',
			prop: 'roleName',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<JkSelectMultiple v-model={scope.row.roleName} collapse-tags collapse-tags-tooltip max-collapse-tags={3}>
						{roleNameType.map((item, index) => {
							return <el-option key={index} label={item.label} value={item.value} />
						})}
					</JkSelectMultiple>
				)
			}
		}
	])
	defineExpose({
		initData,
		getData,
		resetForm,
		isDisabled,
		handelBusiness
	})
	// ------------------------------------------------------流程固定模板结束-------------------------------------------------------
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.top-area {
		margin-right: 100px;
		margin-top: 20px;
	}
</style>
