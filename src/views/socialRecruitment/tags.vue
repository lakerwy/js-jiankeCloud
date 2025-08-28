<template>
	<div>
		<el-form :model="form" inline size="default">
			<el-form-item>
				<el-button type="primary" @click="add()">新增</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border>
			<el-table-column type="index" label="序号" width="60"> </el-table-column>
			<el-table-column prop="dictName" label="字典值"> </el-table-column>
			<el-table-column prop="dictMemo" label="描述"> </el-table-column>
			<el-table-column label="操作">
				<template #default="scope">
					<el-button size="" type="primary" @click="toEdit(scope.row)" class="op_button_css">编辑</el-button>
				</template>
			</el-table-column>
		</el-table>
		<el-drawer title="添加字典" v-model="isShow" size="20%" @closed="resetInfo()">
			<el-form :model="dictInfo" label-width="80px" size="default">
				<el-form-item label="字典值">
					<el-input v-model="dictInfo.dictName"></el-input>
				</el-form-item>
				<el-form-item label="描述">
					<el-input type="textarea" rows="4" v-model="dictInfo.dictMemo"></el-input>
				</el-form-item>
				<el-form-item style="float: right">
					<el-button type="primary" @click="saveDict">保存</el-button>
				</el-form-item>
			</el-form>
		</el-drawer>
	</div>
</template>

<script setup>
	import { Swall } from '@/utils/common'
	import recruitDictApi from '@/api/info/recruitDictApi'
	const form = reactive({})
	const props = defineProps({
		type: {
			default: 'tags',
			type: String
		}
	})
	const dictInfo = ref({
		type: props.type
	})
	const isShow = ref(false)
	const isEdit = ref(false)
	const tableList = ref([])
	async function saveDict() {
		const ret = isEdit.value ? await recruitDictApi.edit(dictInfo.value) : await recruitDictApi.add(dictInfo.value)
		if (ret.code !== 200) {
			Swall('error', '请求失败')
			ElMessage.warning()
			return
		}
		Swall('success', '保存成功')
		resetInfo()
		isShow.value = false
		isEdit.value = false
		getAllDicts()
	}
	function toEdit(row) {
		isEdit.value = true
		dictInfo.value = { ...row }
		isShow.value = true
	}
	function resetInfo() {
		dictInfo.value = {
			type: props.type
		}
	}
	async function getAllDicts() {
		const ret = await recruitDictApi.page({
			type: props.type
		})
		if (ret.code !== 200) {
			Swall('error', '请求失败')
			return
		}
		tableList.value = ret.data.records
	}

	function add() {
		isShow.value = true
	}
	getAllDicts()
</script>

<style lang="scss" scoped></style>
