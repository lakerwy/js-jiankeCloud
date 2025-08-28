<template>
	<div class="app-container style-fmt">
		<el-form :model="form" ref="form" label-width="80px" inline>
			<el-form-item>
				<el-input v-model="form.keyWord" clearable placeholder="请输入司机姓名"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">搜索</el-button>
				<el-button type="primary" @click="resetInfo">重置</el-button>
			</el-form-item>
			<el-form-item>
				<!-- <el-button type="primary" plain @click="toExcel">导出Excel</el-button> -->
			</el-form-item>
		</el-form>
		<el-table :data="breakList" border class="list_table">
			<el-table-column prop="name" label="司机名字" />
			<el-table-column prop="vehicle" label="违章车辆" />
			<el-table-column prop="breakTimeText" label="违章时间" />
			<el-table-column prop="forfeit" label="罚款金额" />
			<el-table-column prop="decisionNo" label="决定书编号" />
			<el-table-column prop="score" label="记分" />
			<el-table-column prop="status" label="状态" :formatter="statusFmt" />
			<el-table-column label="操作">
				<template #default="scope">
					<el-button size="default" type="primary" @click="del(scope.row)" class="op_button_css">删除</el-button>
					<el-button
						size="default"
						type="primary"
						v-if="scope.row.status == 1"
						@click="UpdateDriverBreaks(scope.row)"
						class="op_button_css"
						>处理违章</el-button
					>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="total"
			:page-size="size"
			:current-page="page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
	</div>
</template>

<script>
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import { GetDriverBreaksPageList, DeleteDriverBreaks, UpdateDriverBreaks } from '@/api/carKeke'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	export default {
		name: 'Regulations',
		data() {
			return {
				form: {
					keyWord: ''
				},
				page: 1,
				size: 10,
				total: 0,
				breakList: []
			}
		},
		mounted() {
			this.getBreakList()
		},
		methods: {
			query() {
				this.page = 1
				this.getBreakList()
			},
			resetInfo() {
				this.form.keyWord = ''
				this.page = 1
				this.getBreakList()
			},

			async getBreakList() {
				const ret = await GetDriverBreaksPageList({
					size: this.size,
					current: this.page,
					name: this.form.keyWord
				})
				if (ret.code !== 200) {
					return ElMessage.warning('请求失败')
				}
				this.breakList = ret.data.records
				this.breakList = this.breakList.map((v) => {
					v.breakTimeText = moment(v.breakTime).format('YYYY-MM-DD')
					return v
				})
				this.total = ret.data.total
			},
			async UpdateDriverBreaks(row) {
				try {
					await ElMessageBox.confirm('确定已处理违章吗?', '提示', {
						confirmButtonText: '确定',
						cancelButtonText: '取消',
						type: 'warning'
					}).then(async () => {
						row.status = 2
						const ret = await UpdateDriverBreaks(row)
						if (ret.code == 200) {
							Swall('success', '已处理')
							this.getBreakList()
						} else {
							Swall('error', ret.data.message)
						}
					})
				} catch (error) {
					if (error === 'cancel') {
						ElMessage.warning('已取消操作')
					}
				}
			},
			async del(row) {
				try {
					await ElMessageBox.confirm('确定删除吗?', '提示', {
						confirmButtonText: '确定',
						cancelButtonText: '取消',
						type: 'warning'
					}).then(async () => {
						const ret = await DeleteDriverBreaks([{ id: row.id }])
						if (ret.code == 200) {
							Swall('success', '操作成功')
							this.getBreakList()
						} else {
							Swall('error', ret.data.message)
						}
					})
				} catch (error) {
					if (error === 'cancel') {
						ElMessage.warning('已取消操作')
					}
				}
			},
			//Excel导出函数
			async toExcel() {
				this.expList = this.breakList
				const tHeader = ['司机名字', '违章车辆', '违章时间', '罚款金额', '决定书编号', '记分', '状态']
				const filterVal = ['name', 'vehicle', 'breakTime', 'forfeit', 'decisionNo', 'score', 'status']
				const dictMap = {
					status: this.statusFmt
				}
				const data = this.expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
				export_json_to_excel({
					header: tHeader,
					data,
					filename: `Excel-${moment().format('YYYYMMDD')}`
				})
			},
			statusFmt(row, column, cellValue, index) {
				return cellValue == 1 ? '未处理' : '已处理'
			},
			sizeChange(e) {
				this.page = 0
				this.size = e
				this.getBreakList()
			},
			pageChange(e) {
				this.page = e
				this.getBreakList()
			}
		}
	}
</script>

<style></style>
