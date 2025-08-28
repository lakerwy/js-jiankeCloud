<template>
	<div class="app-container style-fmt">
		<el-form :model="form" ref="form" label-width="80px" inline size="default">
			<el-form-item>
				<el-input v-model="form.keyWord" clearable placeholder="请输入车牌号码"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">搜索</el-button>
				<el-button type="primary" @click="resetInfo">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border class="list_table">
			<el-table-column type="index" label="序号" />
			<el-table-column prop="licenseNo" label="车牌号码" />
			<el-table-column prop="mileages" label="补登里程" />
			<el-table-column prop="optDate" label="补登日期" />
			<el-table-column prop="reasons" label="补登原因" />
			<el-table-column label="操作">
				<template #default="scope">
					<el-button size="default" type="primary" @click="del(scope.row)" class="op_button_css">删除</el-button>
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
	import { GetEnterMileagePageList, DeleteEnterMileage } from '@/api/carKeke'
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
				tableList: []
			}
		},
		mounted() {
			this.gettableList()
		},
		methods: {
			query() {
				this.page = 1
				this.gettableList()
			},
			resetInfo() {
				this.form.keyWord = ''
				this.page = 1
				this.gettableList()
			},

			async gettableList() {
				const ret = await GetEnterMileagePageList({
					size: this.size,
					current: this.page,
					licenseNo: this.form.keyWord
				})
				if (ret.code !== 200) {
					return ElMessage.warning('请求失败')
				}
				this.tableList = ret.data.records
				this.tableList = this.tableList.map((v) => {
					v.optDate = moment(v.optDate).format('YYYY-MM-DD HH:MM:SS')
					return v
				})
				this.total = ret.data.total
			},
			async del(row) {
				try {
					await ElMessageBox.confirm('确定删除吗?', '提示', {
						confirmButtonText: '确定',
						cancelButtonText: '取消',
						type: 'warning'
					}).then(async () => {
						const ret = await DeleteEnterMileage([{ id: row.id }])
						if (ret.code == 200) {
							Swall('success', '操作成功')
							this.gettableList()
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
			statusFmt(row, column, cellValue, index) {
				return cellValue == 1 ? '未处理' : '已处理'
			},
			sizeChange(e) {
				this.page = 0
				this.size = e
				this.gettableList()
			},
			pageChange(e) {
				this.page = e
				this.gettableList()
			}
		}
	}
</script>

<style></style>
