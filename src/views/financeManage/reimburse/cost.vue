<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词"></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>
				<el-button v-if="hasPerm('KEMU_SAVE')" type="primary" @click="toAdd()">新增</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<JKTable
			ref="tableRef"
			:isSerial="false"
			:columns="Columuns"
			:jkConfig="{ isPageable: false, initParam: { size: 100 } }"
			:loadData="loadData"
			:span-method="spanMethod"
		>
			<el-table-column v-if="hasPerm('KEMU_SAVE')" fixed="right" label="操作" width="120">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>

					<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css"> 删除 </el-button>
				</template>
			</el-table-column>
		</JKTable>

		<el-drawer v-model="drawer" :with-header="false" size="1100" @close="resetInfo">
			<jk-form-area title="费用报销单明细科目" v-model="actionType" @save="save">
				<el-form ref="ecardForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
					<h4>基本信息 Basic Information</h4>
					<jk-form>
						<tr>
							<jk-form-item label="一级内容">
								<el-select
									value-key="id"
									placeholder=""
									v-model="formData.parentDictLabel"
									style="width: 100%"
									@change="setItems"
								>
									<el-option
										v-for="(item, index) in parentList"
										:key="index"
										:label="item.parentDictLabel"
										:value="item"
									></el-option>
								</el-select>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="二级内容">
								<el-input v-model="formData.dictLabel" clearable></el-input>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="气泡提示内容">
								<el-input v-model="formData.extJson" type="textarea" :autosize="{ minRows: 2 }"></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
				</el-form>
			</jk-form-area>
		</el-drawer>
	</div>
</template>

<script setup>
	import { getDictList } from '@/api/webapp'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import dictApi from '@/api/dev/dictApi'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import _ from 'lodash'

	import { useRoute } from 'vue-router'
	const route = useRoute()

	const parentList = [
		{ id: '1818130920554221570', parentDictLabel: '日常办公', parentDictValue: '日常办公' },
		{ id: '1818129797952950273', parentDictLabel: '单列支出', parentDictValue: '单列支出' },
		{ id: '1818129862507483138', parentDictLabel: '人力成本', parentDictValue: '人力成本' },
		{ id: '1818130974446833665', parentDictLabel: '业务支出', parentDictValue: '业务支出' }
	]

	// -----------------------检索部分开始--------------------------
	const userInfo = ref(tool.data.get('USER_INFO'))
	const drawer = ref(false)
	const tableRef = ref()
	const typeDict = ref({})
	const total = ref(1)
	const formData = ref({})
	const Columuns = ref([
		{
			label: '一级内容',
			prop: 'parentDictLabel',
			width: 150
		},
		{
			label: '二级内容',
			prop: 'dictLabel',
			width: 150
		},
		{
			label: '气泡提示内容',
			prop: 'extJson'
		}
	])

	const form = ref({
		searchKey: ''
	})

	const actionType = ref()

	// table 数据
	const columnOneShow = ref([])
	async function loadData(parameter) {
		let data = {
			type: 'FINCATE',
			searchKey: form.value.searchKey || undefined
		}

		return getDictList(
			Object.assign(parameter, {
				...data
			})
		).then((ret) => {
			let res = {}

			res.records = ret.data
			res.total = ret.data.length
			total.value = ret.data.length
			res.records.forEach((item) => {})

			res.records = _.orderBy(res.records, ['parentDictLabel'], ['desc'])

			// 根据 type 分组
			const grouped = _.groupBy(res.records, 'parentDictLabel')

			// 计算每个分组的数据条数
			typeDict.value = _.mapValues(grouped, (group) => group.length)
			// 每类合并的其实 index
			let eleStart = 0
			for (let ele in typeDict.value) {
				columnOneShow.value.push(eleStart)
				eleStart += typeDict.value[ele]
			}

			return res
		})
	}

	function spanMethod({ row, column, rowIndex, columnIndex }) {
		if (column.label == '一级内容') {
			if (columnOneShow.value.includes(rowIndex)) {
				return [typeDict.value[row.parentDictLabel], 1]
			} else {
				return [0, 0]
			}
		}
	}
	// -----------------------检索部分结束--------------------------

	async function save() {
		formData.value.dictValue = formData.value.dictLabel
		await dictApi.submitForm(formData.value, !formData.value?.id)
		if (!formData.value?.id) {
			window.location.reload()
		} else {
			reset()
		}
	}
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await dictApi.dictDelete([
				{
					id
				}
			])
			window.location.reload()
		})
	}
	async function query() {
		tableRef.value.refresh()
	}
	async function reset() {
		form.value = {
			keyWord: ''
		}
		drawer.value = false
		await nextTick()
		tableRef.value.refresh()
	}

	function toAdd() {
		drawer.value = true
		actionType.value = 'add'

		formData.value = {
			category: 'BIZ',
			parentSortCode: 99,
			sortCode: 99
		}
	}

	function setItems(item) {
		formData.value.parentId = item.id
		formData.value.parentDictLabel = item.parentDictLabel
		formData.value.parentDictValue = item.parentDictValue
	}
	async function toEdit(row, type) {
		drawer.value = true
		formData.value = row
		actionType.value = 'see'
	}

	async function resetInfo() {
		formData.value = {}

		drawer.value = false
	}

	onMounted(async () => {
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
