<template>
	<div>
		<JkFormArea type="flow" title="生产院及子公司项目产值划分" :sn="formData.sn" :disabled="isDisabled">
			<h4>主合同信息 Source Contract Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="主合同名称" required>
						<el-select
							remote
							filterable
							clearable
							:remote-method="remoteMethod"
							v-model="formData.contractName"
							value-key="id"
							@change="setItems"
						>
							<el-option
								v-for="item in contractList"
								:key="item.id"
								:label="item.projectName"
								:value="item"
							></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-td label="主合同编号">
						<el-input v-model="formData.contractNo" disabled placeholder="自动带出"></el-input>
					</jk-form-td>

					<jk-form-td label="建科所占金额">
						<el-input v-model="formData.contractAmount" disabled placeholder="自动带出">
							<template #append>元</template></el-input
						></jk-form-td
					>
				</tr>
				<tr>
					<jk-form-td label="行业分类">
						<el-input v-model="formData.industryClassification" disabled placeholder="自动带出"></el-input>
					</jk-form-td>

					<jk-form-td label="项目类型">
						<el-input v-model="formData.projectType" disabled placeholder="自动带出"></el-input
					></jk-form-td>
				</tr>

				<tr>
					<jk-form-item label="备注">
						<el-input
							v-model="formData.memo"
							type="textarea"
							:autoSize="{ minRows: 3 }"
							placeholder="请填写"
						></el-input>
					</jk-form-item>
				</tr>
			</jk-form>

			<h4>建科所占金额 -- 产值划分</h4>
			<el-table
				:data="formData.prjValueAllocationItemList"
				border
				class="mb-4"
				:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
				size="small"
				:span-method="objectSpanMethod"
			>
				<el-table-column label="单位类型" prop="unitType" labelClassName="labelRequired"></el-table-column>
				<el-table-column label="单位名称" prop="unitName" labelClassName="labelRequired"></el-table-column>
				<el-table-column label="负责人" prop="leader"></el-table-column>
				<el-table-column label="产值划分比例(%)" prop="allocationRate"></el-table-column>
				<el-table-column label="产值划分金额(元)" prop="allocationAmount"></el-table-column>
				<el-table-column label="费用类型" prop="feeType" labelClassName="labelRequired"></el-table-column>
				<el-table-column label="费用比例(%)" prop="feeRate"></el-table-column>
				<el-table-column label="费用金额(元)" prop="feeAmount"></el-table-column>
				<el-table-column label="备注" prop="memo"></el-table-column>
				<el-table-column align="center" width="140" fixed="right">
					<template #header="scope">
						<el-button type="primary" @click="handleAdd" size="small">添加</el-button>
					</template>
					<template #default="scope">
						<el-button type="warning" size="small" @click="handleEdit(scope.$index, scope.row)">编辑</el-button>
						<el-button type="danger" size="small" @click="handleDelete(scope.$index, scope.row)">删除</el-button>
					</template>
				</el-table-column>
			</el-table>
			<el-dialog
				title="添加/编辑产值划分"
				width="600px"
				v-model="visible"
				@closed="() => ((lonelyObj = {}), (handelType = ''))"
			>
				<div class="text-red-500" style="margin-top: -20px; margin-bottom: 20px">
					产值划分比例、产值划分金额二者至少填写一项<br />费用比例、费用金额二者至少填写一项
				</div>

				<a-form :labelCol="{ style: { width: '100px' } }">
					<a-form-item label="单位类型">
						<a-select v-model:value="lonelyObj.unitType" :disabled="handelType == 'edit'" placeholder="请选择">
							<a-select-option
								:value="i"
								:key="index"
								v-for="(i, index) in ['内部生产院', '外部合作单位']"
							></a-select-option>
						</a-select>
					</a-form-item>

					<a-form-item label="单位名称">
						<a-input v-model:value="lonelyObj.unitName" placeholder="请填写"></a-input>
					</a-form-item>
					<a-form-item label="责任人">
						<a-select v-model:value="lonelyObj.leader" show-search @change="setLeader" placeholder="请选择">
							<a-select-option v-for="u in allUserList" :value="`${u.name}`" :key="u.id"
								>{{ u.name }} - {{ u.firstOrgName }}</a-select-option
							>
						</a-select>
					</a-form-item>

					<a-form-item label="产值划分比例">
						<a-input-number
							v-model:value="lonelyObj.allocationRate"
							max="100"
							:controls="false"
							addon-after="%"
							placeholder="请填写"
					/></a-form-item>
					<a-form-item label="产值划分金额"
						><a-input-number
							v-model:value="lonelyObj.allocationAmount"
							:controls="false"
							addon-after="元"
							placeholder="请填写"
					/></a-form-item>

					<a-form-item label="费用类型" required>
						<a-select v-model:value="lonelyObj.feeType" placeholder="请选择">
							<a-select-option
								:value="i"
								:key="index"
								v-for="(i, index) in [
									'责任上缴',
									'分保费',
									'经营费',
									'技术服务费',
									'项目间接费',
									'固定资产折旧摊销费',
									'税费',
									'其他费用:请备注说明'
								]"
							></a-select-option>
						</a-select>
					</a-form-item>
					<a-form-item label="费用比例"
						><a-input-number
							v-model:value="lonelyObj.feeRate"
							max="100"
							:controls="false"
							addon-after="%"
							placeholder="请填写"
					/></a-form-item>
					<a-form-item label="费用金额"
						><a-input-number
							v-model:value="lonelyObj.feeAmount"
							:controls="false"
							addon-after="元"
							placeholder="请填写"
					/></a-form-item>
					<a-form-item label="备注">
						<a-textarea v-model:value="lonelyObj.memo" :autoSize="{ minRows: 2 }" placeholder="请填写"></a-textarea>
					</a-form-item>
				</a-form>
				<template #footer>
					<div class="dialog-footer">
						<el-button size="default" @click="visible = false">取 消</el-button>
						<el-button size="default" type="primary" @click="saveLonelyObj()">确 定</el-button>
					</div>
				</template>
			</el-dialog>
		</JkFormArea>
	</div>
</template>

<script setup>
	import hetongApi from '@/api/crm/hetongApi'
	import valueAllocApi from '@/api/output/valueAllocApi'
	import { indexAllocationOption } from './index'
	import { processStatus } from '@/utils/constants'
	import { ElMessage } from 'element-plus'
	import { Swall } from '@/utils/common'
	import _ from 'lodash'
	import tool from '@/utils/tool'
	const formData = ref({})
	const lonelyObj = ref({})

	const visible = ref(false)
	const allUserList = tool.data.get('allUserList')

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
	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		formData.value = JSON.parse(data)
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

	watch(
		() => props.value,
		(newVal, oldVal) => {
			nextTick(() => {
				formData.value = tool.serializeOrDeserialize(
					{
						...newVal
					},
					false
				)
				if (!formData.value.prjValueAllocationItemList || formData.value.prjValueAllocationItemList?.length == 0) {
					formData.value.prjValueAllocationItemList = []
				}
			})
		},
		{ deep: true, immediate: true }
	)

	// 产值划分编辑
	const rulesItem = [
		{ prop: 'unitType', label: '单位类型' },
		{ prop: 'unitName', label: '单位名称' },
		{ prop: 'feeType', label: '费用类型' }
	]
	const handelType = ref('')
	function saveLonelyObj() {
		nextTick(() => {
			tool.checkRequired(rulesItem, lonelyObj.value)
			// 产值
			if (!lonelyObj.value.allocationRate && !lonelyObj.value.allocationAmount) {
				return Swall('error', '产值划分比例、产值划分金额二者至少填写一项')
			}

			// 费用
			if (!lonelyObj.value.feeRate && !lonelyObj.value.feeAmount) {
				return Swall('error', '费用比例、费用金额二者至少填写一项')
			}

			if (handelType.value == 'add') {
				// 判断费用类型是否重复
				const nameArray = formData.value.prjValueAllocationItemList
					?.filter((item) => item.unitName == lonelyObj.value.unitName)
					.map((item) => item.feeType)

				if (nameArray?.includes(lonelyObj.value.feeType)) {
					return Swall('error', `${lonelyObj.value.feeType}已存在`)
				}

				formData.value.prjValueAllocationItemList.push(lonelyObj.value)
			} else if (handelType.value == 'edit') {
				formData.value.prjValueAllocationItemList[lonelyObj.value.index] = lonelyObj.value
			}
			formData.value.prjValueAllocationItemList = _.orderBy(
				formData.value.prjValueAllocationItemList,
				['unitType', 'unitName'],
				['asc', 'asc']
			)
			lonelyObj.value = {}
			visible.value = false

			console.log('formData.value.prjValueAllocationItemList', formData.value.prjValueAllocationItemList)
		})
	}
	function setLeader(value, option) {
		lonelyObj.value.leader = option.value
		lonelyObj.value.leaderId = option.key
		console.log('setLeader', { value, option })
	}
	function handleAdd() {
		handelType.value = 'add'
		visible.value = true
	}
	function handleEdit(index, row) {
		nextTick(() => {
			handelType.value = 'edit'
			lonelyObj.value = { ...row }
			lonelyObj.value.index = index
			visible.value = true
		})
	}
	function handleDelete(index, row) {
		nextTick(() => {
			formData.value.prjValueAllocationItemList.splice(index, 1)
		})
	}
	function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
		//定义需要合并的列字段，有哪些列需要合并，就自定义添加字段即可
		const fields = ['unitType', 'unitName', 'leader']
		// 判断只合并定义字段的列数据
		if (row[column.property] && fields.includes(column.property)) {
			return tool.calculateRowspan(row, rowIndex, column.property, formData.value.prjValueAllocationItemList)
		}
		if (row[column.property] && ['allocationRate', 'allocationAmount'].includes(column.property)) {
			return tool.calculateRowspan(row, rowIndex, 'unitName', formData.value.prjValueAllocationItemList)
		}
	}
	// 项目生产单位Table处理结束
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}
	const formDataFmt = ref({})

	const rules = [{ prop: 'contractName', label: '主合同名称' }]
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			tool.checkRequired(rules, formData.value)

			if (!formData.value.prjValueAllocationItemList?.length) return Swall('error', '请填写产值划分内容')

			if (!isDisabled.value) {
				// 产值划分的合同 id
				formData.value.prjValueAllocationItemList = formData.value.prjValueAllocationItemList?.map((item) => {
					item.hetongId = formData.value.hetongId
					return item
				})
				const leaderIds = formData.value.prjValueAllocationItemList?.map((item) => item.leaderId)
				const leaderIdsUniq = _.compact([...new Set(leaderIds)])
				formData.value.managerIds = leaderIdsUniq.join(',')
			}

			formDataFmt.value = {
				...formData.value
			}

			resolve(formDataFmt.value)
		})
	}

	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value

			const ret = isDisabled.value
				? await valueAllocApi.edit(formDataFmt.value)
				: await valueAllocApi.add(formDataFmt.value)
			if (ret.code == 200) {
				resolve()
			}
		})
	}

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})

	// 获取立项项目列表
	const contractList = ref([])
	async function remoteMethod(query) {
		const ret = await hetongApi.limitPage({
			searchKey: query,
			size: 20,
			current: 1
		})
		if (ret.code == 200) {
			nextTick(() => {
				contractList.value = ret.data.records.filter((v) => v.status == processStatus.COMPLETED)
			})
		}
	}
	function setItems(item) {
		nextTick(() => {
			console.log('item', item)
			formData.value.hetongId = item.id
			formData.value.contractName = item.projectName
			formData.value.contractNo = item.contractNo

			formData.value.contractAmount = item.contractAmount
			formData.value.industryClassification = item.industryClassification
			formData.value.projectType = item.bizProjectType
		})
	}

	onBeforeMount(() => {
		nextTick(async () => {
			formData.value.indexDetailOption = indexAllocationOption
			remoteMethod()
		})
	})

	defineExpose({
		initData,
		getData,
		resetForm,
		handelBusiness,
		isDisabled
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
