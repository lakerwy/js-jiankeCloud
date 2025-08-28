<template>
	<div>
		<el-form :model="form" inline @submit.native.prevent label-width="auto" label-position="left">
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="人员类别">
				<el-select v-model="form.userType" placeholder="请选择用户类型" clearable>
					<el-option value="总部"></el-option>
					<el-option value="分公司"></el-option>
					<el-option value="外聘人员"></el-option>
					<el-option value="其他"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="注册单位">
				<el-select v-model="form.unit" value-key="" placeholder="" clearable filterable>
					<el-option v-for="item in unitOptions" :key="item.value" :label="item.value" :value="item.value"> </el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="证书所在单位">
				<el-select v-model="form.certUnit" placeholder="" style="width: 100%" clearable>
					<el-option
						v-for="item in certUnitOptions"
						:key="item.value"
						:label="item.value"
						:value="item.value"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="社保所在地">
				<el-input v-model="form.insUnit" clearable></el-input>
			</el-form-item>
			<el-form-item label="有效期状态">
				<el-select v-model="form.certStage" placeholder="请选择状态" clearable>
					<el-option value="临近六个月"></el-option>
					<el-option value="临近一个月"></el-option>
					<el-option value="已过期"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="部门">
				<el-input placeholder="" v-model="form.dept"></el-input>
			</el-form-item>
			<el-form-item label="学历专业">
				<el-input placeholder="" v-model="form.eduMajor"></el-input>
			</el-form-item>
			<el-form-item label="注册类别/证书名称">
				<el-input placeholder="" v-model="form.certType"></el-input>
			</el-form-item>
			<el-form-item label="级别/类别/工种">
				<el-input placeholder="" v-model="form.level"></el-input>
			</el-form-item>
			<el-form-item label="证书专业">
				<el-input placeholder="" v-model="form.major"></el-input>
			</el-form-item>
			<el-form-item label="存管部门">
				<el-input placeholder="" v-model="form.depositAddress"></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add" v-if="certStatus == certStatusDict.EFFECTIVE && hasPerm('ZIZHI_EDITE')"
					>新增</el-button
				>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button></el-form-item
			>
		</el-form>
		<el-table
			v-if="props.type == 'ranks' && titleList.length > 0"
			:data="titleList"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			border
			class="mb-2"
			size="small"
		>
			<template v-for="item in Object.keys(titleList[0])">
				<el-table-column :label="item" :prop="item" align="center"> </el-table-column>
			</template>
		</el-table>
		<el-table
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			@row-dblclick="(row) => toEdit(row, 'see')"
			class="tableAuto"
		>
			<el-table-column
				v-for="item in props.type == 'register' ? registerColumns : props.type == 'train' ? trainColumns : ranksColumns"
				:label="item.title"
				:prop="item.dataIndex"
				:width="item.width"
				show-overflow-tooltip
			>
			</el-table-column>
			<el-table-column label="有效期状态" width="120">
				<template #default="scope">
					<el-tag v-if="scope.row.certStage" :type="tagTypeFmt(scope.row.certStage)">{{ scope.row.certStage }}</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="180" fixed="right">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
						>查看</el-button
					>
					<el-button
						size="small"
						type="primary"
						v-if="hasPerm('ZIZHI_EDITE')"
						@click="del(scope.row.id)"
						class="op_button_css"
					>
						删除
					</el-button>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>

		<el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="resetInfo">
			<JkFormArea
				title="证书信息登记表"
				:type="hasPerm('ZIZHI_EDITE') ? 'work' : 'flow'"
				:sn="formData.sn"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="模块类别" colspan="7">
							<el-radio-group v-model="formData.type" disabled size="small">
								<template v-for="(value, key) in typeFmt">
									<el-radio :label="value"> </el-radio>
								</template>
							</el-radio-group>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="用户类型" colspan="7">
							<el-radio-group v-model="formData.userType" size="small" @change="changePersonOption">
								<el-radio label="总部"> </el-radio>
								<el-radio label="分公司"> </el-radio>
								<el-radio label="外聘人员"> </el-radio>
								<el-radio label="其他"> </el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="姓名" colspan="2">
							<el-autocomplete
								style="width: 100%"
								value-key="id"
								placeholder="选择用户类型后可搜索"
								:fetch-suggestions="fetchSuggestions"
								clearable
								v-model="formData.name"
								@select="setPersonItems"
							>
								<template #default="{ item }">
									<div>{{ item.name + '-' + item.dept }}</div>
								</template>
							</el-autocomplete>
						</jk-form-item>
						<jk-form-item label="身份证号" colspan="2">
							<el-input placeholder="" v-model="formData.idNumber"></el-input>
						</jk-form-item>
						<jk-form-item label="部门" colspan="2">
							<el-input placeholder="" v-model="formData.dept"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="社保所在地" colspan="2">
							<el-input placeholder="" v-model="formData.insUnit"></el-input>
						</jk-form-item>
						<jk-form-item label="学校专业" colspan="2">
							<el-input placeholder="" v-model="formData.eduMajor"></el-input>
						</jk-form-item>
						<jk-form-item label="毕业时间" colspan="2">
							<el-date-picker
								class="time-picker"
								type="date"
								v-model="formData.graduateDate"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>证书信息 Certificate Information</h4>
				<jk-form>
					<tr>
						<jk-form-item :label="formData.type == '职称证书' ? '资格证名称' : '证书名称'" colspan="7">
							<CertificateSelect
								clearable
								:data="formOptions"
								v-model="formData.certTypeId"
								@change="
									(v) => {
										formData.majorId = ''
										formData.levelId = ''
										levelOptions = getChildNodesByName(v, formOptions)
									}
								"
							/>
						</jk-form-item>
					</tr>
					<tr v-if="formData.type != '职称证书'">
						<jk-form-item :label="formData.type == '注册证书' ? '级别' : '类别/工种'" colspan="7">
							<CertificateSelect
								:data="levelOptions"
								v-model="formData.levelId"
								@change="
									(v) => {
										formData.majorId = ''
										majorOptions = getChildNodesByName(v, levelOptions)
									}
								"
							/>
						</jk-form-item>
					</tr>
					<tr v-if="formData.type == '注册证书'">
						<jk-form-item label="专业" colspan="7">
							<CertificateSelect
								show-checkbox
								multiple
								:data="majorOptions"
								check-on-click-node
								v-model="formData.majorId"
								ref="majorRef"
							/>
						</jk-form-item>
					</tr>
					<tr v-if="formData.type == '职称证书'">
						<jk-form-item label="专业" colspan="7">
							<el-input placeholder="" v-model="formData.major"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="证书编号" colspan="2">
							<el-input placeholder="" v-model="formData.certNo"></el-input>
						</jk-form-item>
						<jk-form-item label="执业印章号" colspan="2" v-if="formData.type != '职称证书'">
							<el-input placeholder="" v-model="formData.certSealNo"></el-input>
						</jk-form-item>
						<jk-form-item label="授予时间" colspan="2" v-else>
							<el-date-picker
								class="time-picker"
								type="date"
								v-model="formData.certSealNo"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="发证日期" colspan="2">
							<el-date-picker
								class="time-picker"
								type="date"
								v-model="formData.issueDate"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="是否长期有效" colspan="7">
							<el-radio-group v-model="formData.isValid" size="small">
								<el-radio label="是"> </el-radio>
								<el-radio label="否"> </el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="有效期" colspan="7" v-if="formData.isValid != '是'">
							<el-date-picker
								class="time-picker"
								type="date"
								v-model="formData.validity"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="存管部门" colspan="7">
							<el-select v-model="formData.depositAddress" placeholder="请选择" clearable style="width: 100%">
								<el-option value="电子证书"></el-option>
								<el-option value="资质部"></el-option>
								<el-option value="扫描件"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item :label="formData.type == '职称证书' ? '发证单位' : '注册单位'" colspan="7">
							<el-input placeholder="" v-model="formData.unit"></el-input>
							<!-- <el-select v-else v-model="formData.unit" placeholder="" clearable>
								<el-option
									v-for="item in unitOptions"
									:key="item.value"
									:label="item.value"
									:value="item.value"
								></el-option>
							</el-select> -->
						</jk-form-item>
					</tr>
					<tr v-if="formData.type == '培训证书'">
						<jk-form-item label="证书所在单位" colspan="7">
							<el-select v-model="formData.certUnit" placeholder="" clearable>
								<el-option
									v-for="item in certUnitOptions"
									:key="item.value"
									:label="item.value"
									:value="item.value"
								></el-option>
							</el-select>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="备注" colspan="7">
							<el-input type="textarea" rows="4" placeholder="" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="证书状态" colspan="7">
							<el-select v-model="formData.certStatus" placeholder="">
								<el-option value="0" label="有效"></el-option>
								<el-option value="1" label="无效"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="附件" colspan="7">
							<XnNewUpload v-model="formData.attach"></XnNewUpload>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup>
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import CertificateSelect from './CertificateSelect.vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import qualificationApi from '@/api/hr/qualificationApi'
	import {
		registerColumns,
		trainColumns,
		ranksColumns,
		getChildNodesByName,
		certStatusDict,
		tagTypeFmt,
		unitOptions
	} from './constant'
	const certStatus = inject('certStatus', certStatusDict.EFFECTIVE)
	const certUnitOptions = ref(tool.dictList('CERTIFICATE_UNIT'))
	const isAdvanced = ref(false)
	const form = reactive({
		searchKey: ''
	})
	const props = defineProps({
		type: {
			type: String,
			default: 'register'
		}
	})
	const typeFmt = {
		register: '注册证书',
		train: '培训证书',
		ranks: '职称证书'
	}
	// const formOptions = ref(tool.filterNodes(tool.dictTypeList('ZZCX_OPTIONFMT'), typeFmt[props.type]))
	//由于tab页需要先固定死类别，所以这里写死了ID，分别对应字典三种类型的ID用于直接过滤证书名称下拉内容
	const typeIdFmt = {
		register: '1753221284097544193',
		train: '1753253658642468866',
		ranks: '1762293948990144514'
	}
	const formOptions = ref(getChildNodesByName(typeIdFmt[props.type], tool.dictTypeList('ZZCX_OPTIONFMT')))
	const levelOptions = ref(formOptions.value)
	const majorOptions = ref(formOptions.value)
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	const titleList = ref([{}])
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})

	const tableList = ref()
	async function getTableList() {
		const ret = await qualificationApi.page({
			...form,
			type: typeFmt[props.type],
			userStatus: certStatus || certStatusDict.EFFECTIVE,
			size: queryParms.size,
			current: queryParms.page
			// sortField: 'createTime',
			// sortOrder: 'DESCEND'
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.validity = v.isValid == '是' ? '长期有效' : v.validity
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	async function getTitleList() {
		const titleOrder = ['正高级工程师', '高级工程师', '工程师', '助理工程师', '技术员']
		const sortedTitleList = {}
		const titleResult = await qualificationApi.titleTotal()
		titleOrder.forEach((title) => {
			if (titleResult.data[title]) {
				sortedTitleList[title] = titleResult.data[title]
			}
		})
		if (titleResult.code == 200) {
			titleList.value = [sortedTitleList]
		}
	}
	// -----------------------检索部分结束--------------------------
	// 抽屉部分

	async function del(id) {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await qualificationApi.delete([
					{
						id
					}
				])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch((error) => {
				ElMessage.warning('已取消操作')
			})
	}

	function reset() {
		queryFlag.value = false
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})

		query()
	}
	function add() {
		actionType.value = ''
		formData.value.type = typeFmt[props.type]
		drawer.value = true
	}
	async function toExcel() {
		let expList
		const tHeader = []
		const filterVal = []
		if (props.type == 'register') {
			registerColumns.map((v) => {
				tHeader.push(v.title)
				filterVal.push(v.dataIndex)
			})
		} else if (props.type == 'train') {
			trainColumns.map((v) => {
				tHeader.push(v.title)
				filterVal.push(v.dataIndex)
			})
		} else {
			ranksColumns.map((v) => {
				tHeader.push(v.title)
				filterVal.push(v.dataIndex)
			})
		}
		const ret = await qualificationApi.page({
			...form,
			type: typeFmt[props.type]
		})
		expList = ret.data.records
		const dictMap = {}
		let data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}

	async function toEdit(row, type) {
		await getDetail(row.id)
		actionType.value = type
		drawer.value = true
	}
	async function getDetail(id) {
		const ret = await qualificationApi.detail({
			id
		})
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
				formData.value.majorId = convertToArray(ret.data.majorId)
				if (formData.value.certTypeId) {
					levelOptions.value = getChildNodesByName(formData.value.certTypeId, formOptions.value)
				}
				if (formData.value.levelId) {
					majorOptions.value = getChildNodesByName(formData.value.levelId, levelOptions.value)
				}
			})
		}
	}
	function convertToArray(str) {
		if (str) {
			return str.split(',').map((item) => item.slice(1, -1))
		} else {
			return []
		}
	}

	const queryFlag = ref(false)
	function query() {
		queryParms.page = 1
		getTableList()
	}
	const majorRef = ref()
	const save = async () => {
		let formDataFmt = { ...formData.value }
		const majorNodes = majorRef.value ? majorRef.value.treeSelect.getCheckedNodes() : null
		if (formDataFmt.type != '职称证书') {
			formDataFmt.major = majorNodes && majorNodes.length > 0 ? majorNodes.map((item) => item.dictLabel).join(',') : ''
		}
		formDataFmt.majorId =
			formDataFmt.majorId && formDataFmt.majorId.length > 0
				? formDataFmt.majorId.map((str) => `[${str}]`).join(',')
				: ''
		formDataFmt.validity = formDataFmt.isValid != '是' ? formDataFmt.validity : ''

		const ret =
			actionType.value == 'edit' ? await qualificationApi.edit(formDataFmt) : await qualificationApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			getTableList()
			drawer.value = false
			actionType.value = 'see'
		}
	}
	function fetchSuggestions(queryString, callback) {
		let filteredList = rightPersonList.value.filter((item) => {
			return item.name.toLowerCase().indexOf(queryString.toLowerCase()) > -1
		})
		callback(filteredList)
	}
	const allPersonList = ref([])
	const rightPersonList = ref([])
	async function getAllPerson() {
		const ret = await qualificationApi.list()
		if (ret.code == 200) {
			allPersonList.value = ret.data
		}
	}
	const personOptionFmt = {
		总部: '1',
		分公司: '2',
		外聘人员: '3',
		其他: '4'
	}
	function changePersonOption(v) {
		nextTick(() => {
			formData.value.name = ''
			formData.value.userId = ''
			rightPersonList.value = allPersonList.value.filter((item) => {
				return item.userType == personOptionFmt[v]
			})
		})
	}
	function resetInfo() {
		formData.value = {}
		levelOptions.value = formOptions.value
		majorOptions.value = formOptions.value
		rightPersonList.value = []
	}
	function setPersonItems(item) {
		nextTick(() => {
			formData.value.name = item.name
			formData.value.idNumber = item.idNumber
			formData.value.userId = item.id
			formData.value.insUnit = item.insUnit
			formData.value.eduMajor = item.eduMajor
			formData.value.graduateDate = item.graduateDate
			formData.value.dept = item.dept
		})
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

	import { Swall } from '@/utils/common'
	import { processStatus } from '@/utils/constants'
	import tool from '@/utils/tool'

	onMounted(async () => {
		getTableList()

		await getAllPerson()
	})
	defineExpose({
		query,
		getTitleList
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
