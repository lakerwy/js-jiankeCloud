<template>
	<div>
		<el-table :data="tableList" border :headerCellStyle="{ backgroundColor: '#f5f5f5' }">
			<el-table-column label="登记单号">
				<template #default="scope">
					<span class="sn-Style" @click="toEdit(scope.row, 'see')">{{ scope.row.sn }}</span>
				</template>
			</el-table-column>
			<el-table-column label="出图（盖章）时间" prop="sealDate"> </el-table-column>
			<el-table-column label="出图份数" prop="mapCopies" width="100"> </el-table-column>
			<el-table-column label="合同编号" prop="contractNo"> </el-table-column>
			<el-table-column label="用印类别" prop="useType" width="100"> </el-table-column>
			<el-table-column label="印章名称" prop="sealName"> </el-table-column>
			<el-table-column label="是否留档" prop="isFile" width="100"> </el-table-column>
			<el-table-column label="是否物流" prop="isLogistics" width="100"> </el-table-column>
			<el-table-column label="备注" prop="note"> </el-table-column>
		</el-table>

		<el-drawer v-model="drawer" :with-header="false" :size="1100" :destroy-on-close="true" @closed="resetInfo">
			<div style="padding: 10px 0 0 30px">
				<div v-if="usercategory == 'DEPT'" style="margin-bottom: 10px">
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
			</div>
			<ComponentPage :value="formData" ref="ComponentPageRef"></ComponentPage>
		</el-drawer>
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import drawingApi from '@/api/info/drawingApi'
	import mapRegisterApi from '@/api/info/mapRegisterApi'
	import ComponentPage from '@/views/flw/customform/drawReporting/plot-create.vue'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	const userInfo = ref(tool.data.get('USER_INFO'))
	const usercategory = userInfo.value.category

	// 出图记录
	const chutuId = ref('')
	const tableList = ref([])
	const getViewTable = async (id) => {
		if (id) {
			chutuId.value = id
			const ret = await drawingApi.detail({ id })
			if (ret.code == 200 && ret.data.bizMapRegisterList) {
				tableList.value = ret.data.bizMapRegisterList.map((v) => {
					v.contractNo = ret.data.contractNo
					return v
				})
			}
		}
	}
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref()
	const ComponentPageRef = ref()
	const processDetailRef = ref()
	async function toFlow(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
	}

	watch(
		() => actionType.value,
		(newVal, oldVal) => {
			nextTick(() => {
				ComponentPageRef.value.isDisabled = !(newVal == 'edit')
			})
		}
	)

	// 编辑
	async function toEdit(row, type) {
		// if (row.status == processStatus.COMPLETED) {
		drawer.value = true
		nextTick(() => {
			ComponentPageRef.value.resetForm()
		})
		actionType.value = type
		await getDetail(row.id)
	}

	// 保存
	async function save() {
		ComponentPageRef.value.getData().then(async (values) => {
			if (values && values.useType && typeof values.useType === 'object') {
				values.useType = values.useType.join(',')
			}
			console.log('values', values)
			const ret = await mapRegisterApi.edit(values)
			if (ret.code == 200) {
				Swall('success', '保存成功')
				drawer.value = false
				await getViewTable(chutuId.value)
			}
		})
	}
	async function getDetail(id) {
		const ret = await mapRegisterApi.detail({ id })
		if (ret.code == 200) {
			formData.value = { ...ret.data }
		}
	}
	function resetInfo() {
		nextTick(() => {
			formData.value = {}
		})
	}
	defineExpose({
		getViewTable
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.chutu-sn {
		cursor: pointer;
	}

	.chutu-sn:hover {
		color: var(--primary-color);
		text-decoration: underline;
	}
</style>
