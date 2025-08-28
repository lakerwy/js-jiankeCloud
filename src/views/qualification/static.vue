<template>
	<div>
		<el-form :model="form" inline size="default" @submit.native.prevent label-position="left">
			<el-form-item label="关键词">
				<el-input v-model="form.searchKey" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>

				<el-button @click="reset">重置</el-button>
			</el-form-item>
			<br />
			<div v-for="(value, key) in keyFmt">
				<el-form-item :label="keyFmt[key].searchlabel">
					<el-cascader
						ref="cascaderRef"
						:collapse-tags="true"
						:max-collapse-tags="2"
						style="width: 800px"
						filterable
						collapse-tags-tooltip
						v-model="searchObj[keyFmt[key].dataName]"
						@change="setFormObj"
						:options="tool.filterNodes(formOptions, keyFmt[key].searchlabel)"
						:props="{
							multiple: true,
							checkStrictly: true,
							expandTrigger: 'hover',
							value: 'id',
							label: 'name'
						}"
						clearable
					>
						<template #default="{ node, data }">
							<span>{{ data.name }}</span>
							<span v-if="!node.isLeaf"> ({{ data.children.length }}) </span>
						</template>
					</el-cascader>
				</el-form-item>
				<br />
			</div>
		</el-form>

		<template v-for="(value, key) in tableObj">
			<div flex="main:justify">
				<h3 style="font-weight: 700">{{ keyFmt[key].name + '(' + value.length + ')' }}</h3>
				<el-button
					style="margin: 0 0 10px 0"
					:icon="Files"
					type="primary"
					v-if="hasPerm('ZIZHI_EDITE')"
					@click="toExcel(value, keyFmt[key].columuns)"
					>导出</el-button
				>
			</div>

			<el-table
				:data="value"
				border
				max-height="300"
				size="small"
				table-layout="auto"
				:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
				@row-dblclick="(row) => toSee(row, 'see')"
				class="tableAuto mb-6"
			>
				<el-table-column label="序号" type="index" align="center"> </el-table-column>
				<el-table-column
					min-width="100"
					v-for="item in keyFmt[key].columuns"
					:label="item.title"
					:prop="item.dataIndex"
					:width="item.width"
					:fixed="item?.fixed"
					showOverflowTooltip
				>
				</el-table-column>
				<el-table-column label="操作" width="80" align="center" fixed="right">
					<template #default="scope">
						<el-button size="small" type="primary" @click="toSee(scope.row, 'see')" class="op_button_css"
							>查看</el-button
						>
					</template>
				</el-table-column>
			</el-table>
		</template>

		<el-drawer
			v-model="drawer"
			:with-header="false"
			:size="1100"
			@closed="
				formData = {
					userInfo: {}
				}
			"
		>
			<el-button type="primary" class="el-icon-printer" v-print="'#printArea'" style="float: right; margin-right: 30px">
				打印</el-button
			>
			<JkFormArea title="注册证书信息登记表" disabled type="flow">
				<h4>人员基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="用户类型" colspan="7">
							<el-radio-group v-model="formData.userInfo.userType" size="small">
								<el-radio label="总部"> </el-radio>
								<el-radio label="分公司"> </el-radio>
								<el-radio label="外聘人员"> </el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="姓名" colspan="2">
							<el-input placeholder="" v-model="formData.userInfo.name"></el-input>
						</jk-form-item>
						<jk-form-item label="身份证号" colspan="2">
							<el-input placeholder="" v-model="formData.userInfo.idNumber"></el-input>
						</jk-form-item>
						<jk-form-item label="部门" colspan="2">
							<el-input placeholder="" v-model="formData.userInfo.dept"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="社保所在地" colspan="2">
							<el-input placeholder="" v-model="formData.userInfo.insUnit"></el-input>
						</jk-form-item>
						<jk-form-item label="学校专业" colspan="2">
							<el-input placeholder="" v-model="formData.userInfo.eduMajor"></el-input>
						</jk-form-item>
						<jk-form-item label="毕业时间" colspan="2">
							<el-input
								placeholder=""
								v-model="formData.userInfo.graduateDate"
								:formatter="
									(v) => {
										return v ? $moment(v).format('YYYY-MM-DD') : ''
									}
								"
							></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<template v-for="(value, key) in keyFmt">
					<h4>{{ value.name }}</h4>
					<el-table
						:data="formData[key]"
						border
						size="small"
						table-layout="auto"
						:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
						class="tableAuto mb-2"
					>
						<el-table-column
							min-width="100"
							v-for="item in keyFmt[key].columuns"
							:label="item.title"
							:prop="item.dataIndex"
							:width="item.width"
							:fixed="item?.fixed"
							showOverflowTooltip
						/>
					</el-table>
				</template>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup>
	import { Files } from '@element-plus/icons-vue'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import qualificationApi from '@/api/hr/qualificationApi'
	import { registerColumns, trainColumns, ranksColumns, getChildNodesByName } from './components/constant'
	import tool from '@/utils/tool'
	const activeNames = ref(['otherCertList', 'reCertList', 'trCertList'])
	const searchObj = ref({
		registerSearch: [],
		titleSearch: [],
		trainSearch: []
	})

	const formOptions = ref(tool.dictTypeList('ZZCX_OPTIONFMT'))
	let form = reactive({
		searchKey: '',
		registerSearch: {
			threeParams: []
		},
		titleSearch: {
			threeParams: []
		},
		trainSearch: {
			threeParams: []
		}
	})
	const keyFmt = reactive({
		reCertList: {
			name: '注册类 Register Information',
			columuns: registerColumns,
			searchlabel: '注册证书',
			dataName: 'registerSearch'
		},

		otherCertList: {
			name: '职称类 Ranks Information',
			columuns: ranksColumns,
			searchlabel: '职称证书',
			dataName: 'titleSearch'
		},
		trCertList: {
			name: '培训类 Rrain Information',
			columuns: trainColumns,
			searchlabel: '培训证书',
			dataName: 'trainSearch'
		}
	})
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({
		userInfo: {}
	})
	// -----------------------检索部分开始--------------------------

	const tableObj = ref({
		reCertList: [],
		otherCertList: [],
		trCertList: []
	})
	function toFmtIndustryClassification(arrayData, dataName) {
		form[dataName] = {
			threeParams: []
		}
		if (arrayData.length > 0) {
			arrayData.forEach((arr, index) => {
				form[dataName].threeParams.push({
					certTypeId: arr[1],
					levelId: arr[2],
					majorId: arr[3]
				})
			})
			form[dataName].type =
				dataName == 'registerSearch' ? '注册证书' : dataName == 'titleSearch' ? '职称证书' : '培训证书'
		} else {
			form[dataName] = null
		}
	}
	async function getTableList() {
		Object.keys(searchObj.value).forEach((v) => {
			toFmtIndustryClassification(searchObj.value[v], v)
		})

		const ret = await qualificationApi.searchPage({
			...form
		})

		if (ret.code == 200) {
			tableObj.value = ret.data
		}
	}
	// -----------------------检索部分结束--------------------------
	// 抽屉部分

	function reset() {
		searchObj.value = {
			registerSearch: [],
			titleSearch: [],
			trainSearch: []
		}
		form.searchKey = ''
		form.registerSearch = {
			threeParams: []
		}
		form.titleSearch = {
			threeParams: []
		}
		form.trainSearch = {
			threeParams: []
		}
		tableObj.value = {
			reCertList: [],
			trCertList: [],
			otherCertList: []
		}
	}

	async function toExcel(arrayData, columns) {
		let expList
		const tHeader = []
		const filterVal = []
		columns.map((v) => {
			tHeader.push(v.title)
			filterVal.push(v.dataIndex)
		})
		expList = arrayData
		const dictMap = {}
		let data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	async function toSee(row, type) {
		actionType.value = type
		drawer.value = true
		const ret = await qualificationApi.searchDetail({ id: row.id })
		if (ret.code == 200) {
			formData.value = { ...ret.data }
		}
	}
	const queryFlag = ref(false)
	function query() {
		getTableList()
	}

	const cascaderRef = ref()
	function setFormObj() {}

	onMounted(async () => {
		// getTableList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
