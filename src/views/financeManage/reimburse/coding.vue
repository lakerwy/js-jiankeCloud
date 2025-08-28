<template>
	<div class="app-container style-fmt">
		<el-table
			:data="tableList"
			border
			@row-dblclick="(row) => toEdit(row.id)"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		>
			<el-table-column label="公司" prop="dictLabel" align="center"></el-table-column>
			<el-table-column label="公司码" prop="dictValue" align="center"></el-table-column>

			<el-table-column label="年" prop="year" align="center"></el-table-column>
			<el-table-column label="月" prop="month" align="center"></el-table-column>

			<el-table-column label="单据顺序号" prop="sn" align="center"></el-table-column>

			<el-table-column label="最终形成的编码" prop="finalCode" align="center"></el-table-column>

			<el-table-column label="操作" width="120">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>
				</template>
			</el-table-column>
		</el-table>

		<el-drawer v-model="drawer" :with-header="false" size="1100" @close="resetInfo">
			<jk-form-area title="收单编码规则" v-model="actionType" type="flow" @save="save">
				<el-form ref="ecardForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
					<h4>基本信息 Basic Information</h4>
					<jk-form>
						<tr>
							<jk-form-item label="公司" colspan="5">
								<el-input v-model="formData.dictLabel"></el-input>
							</jk-form-item>
							<jk-form-item label="公司码">
								<el-input v-model="formData.dictValue"></el-input>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="年">
								<el-input v-model="formData.year"></el-input>
							</jk-form-item>
							<jk-form-item label="月">
								<el-input v-model="formData.month"></el-input>
							</jk-form-item>
							<jk-form-item label="顺序号">
								<el-input v-model="formData.sn"></el-input>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="最终形成的编码">
								<el-input v-model="formData.finalCode"></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
				</el-form>
			</jk-form-area>
		</el-drawer>
	</div>
</template>

<script setup>
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import _ from 'lodash'

	import { useRoute } from 'vue-router'
	const route = useRoute()

	// -----------------------检索部分开始--------------------------
	const userInfo = ref(tool.data.get('USER_INFO'))
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	const drawer = ref(false)
	const tableRef = ref()
	const tableList = ref([])
	const total = ref(1)
	const formData = ref({})

	const form = ref({
		searchKey: ''
	})

	// 收款单位公司码
	const companyArray = tool.dictTypeList('CORP-CODE')

	const year = moment().format('YY')
	const month = moment().format('MM')

	const actionType = ref()

	// -----------------------检索部分结束--------------------------
	async function save() {}
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {})
	}
	function reset() {
		form.value = {
			keyWord: ''
		}
		query()
	}

	async function toEdit(row, type = 'see') {
		drawer.value = true
		actionType.value = type
		formData.value = row
	}

	async function query() {
		tableList.value = companyArray.map((item, index) => {
			item.year = year
			item.month = month
			console.log('index', index + 1)
			item.sn = _.padStart(index + 1, 3, '0')

			item.finalCode = `${item.dictValue}${year}${month}${item.sn}`

			return item
		})
	}

	async function resetInfo() {
		formData.value = {}

		drawer.value = false
	}

	onMounted(async () => {
		await query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
