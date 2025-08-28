<template>
	<div>
		<el-table :data="tableList" border :headerCellStyle="{ backgroundColor: '#f5f5f5' }">
			<el-table-column label="校审单号">
				<template #default="scope">
					<div class="sn-Style">
						<span @click="handleDetail(scope.row.id)">{{ scope.row.sn }}</span>

						<el-tag style="cursor: pointer; margin-left: 10px" @click="doPaste(scope.row.id)">复制链接</el-tag>
					</div>
				</template>
			</el-table-column>
			<el-table-column label="专业类别" prop="profession"> </el-table-column>
			<el-table-column label="校审人" prop="reader"> </el-table-column>
			<el-table-column label="校审次数" prop="counts"> </el-table-column>
			<el-table-column label="终审时间" prop="auditTime"> </el-table-column>
			<el-table-column label="当前状态">
				<template #default="scope">
					<el-select
						v-if="usercategory == 'DEPT'"
						v-model="scope.row.status"
						@change="updateAuditListsStatus(scope.row.id, scope.row.status)"
					>
						<el-option label="校审中" value="0"></el-option>
						<el-option label="校审通过" value="1"></el-option>
						<el-option label="已撤回" value="2"></el-option>
						<el-option label="已拒绝" value="3"></el-option>
						<el-option label="已终止" value="4"></el-option>
					</el-select>
					<span v-else>{{ scope.row.statusText }}</span>
				</template>
			</el-table-column>
		</el-table>
	</div>
</template>

<script setup>
	import useClipboard from 'vue-clipboard3'
	import drawingApi from '@/api/info/drawingApi'
	import { updateAuditLists, getAuditCode } from '@/api/yun/jiaoshen'
	import { ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	const userInfo = ref(tool.data.get('USER_INFO'))
	const usercategory = userInfo.value.category
	const statusDict = ref({
		0: '校审中',
		1: '校审通过',
		2: '已撤回',
		3: '已拒绝',
		4: '已终止'
	})

	const drawer = ref(false)
	const tableList = ref([])
	const getViewTable = async (id) => {
		if (id) {
			const ret = await drawingApi.detail({ id })
			if (ret.code == 200) {
				tableList.value = ret.data.bizAuditListsList.map((v) => {
					v.statusText = statusDict.value[v.status]
					return v
				})
			}
		}
	}
	async function toEdit(id) {
		drawer.value = true
	}

	// 复制链接
	const code = ref('')
	const { toClipboard } = useClipboard()
	const doPaste = async (id) => {
		const ret = await getAuditCode({ id: id })
		if (ret.code === 200) {
			code.value = ret.data
			const text = tool.getHost() + '/mapAudit?auditId=' + id + '&code=' + code.value

			try {
				await toClipboard(text)
				Swall('success', '复制成功')
			} catch (e) {
				console.log(e)
				Swall('error', '复制失败')
			}
		} else {
			Swall('error', '复制链接失败')
		}
	}

	function handleDetail(id) {
		window.open('/mapAudit?auditId=' + id + '&code=' + code.value)
	}
	// 校审主表编辑
	const updateAuditListsStatus = async (id, status) => {
		ElMessageBox.confirm('确定修改状态吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await updateAuditLists({ id, status })
				if (ret.code === 200) {
					Swall('success', '操作成功')
				} else {
					Swall('success', '操作失败')
				}
			})
			.catch(() => {})
	}
	defineExpose({
		getViewTable
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
