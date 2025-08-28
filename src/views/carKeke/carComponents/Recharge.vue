<template>
	<div class="app-container style-fmt">
		<el-form :model="form" ref="form" label-width="80px" inline size="default">
			<el-form-item>
				<el-input v-model="form.keyWord" placeholder="请输入卡号"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">搜索</el-button>
				<el-button type="primary" @click="resetInfo">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="rechargeList" border class="list_table">
			<el-table-column prop="cardNumber" label="卡号" />
			<el-table-column prop="topUpDate" label="充值日期" />
			<el-table-column prop="amount" label="充值金额(元)" />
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
	import { GetOilTopUpPageList, DeleteOilTopUp } from '@/api/carKeke'
	import moment from 'moment'
	export default {
		data() {
			return {
				form: {
					keyWord: ''
				},
				page: 1,
				size: 10,
				total: 0,
				rechargeList: []
			}
		},
		mounted() {
			this.getRechargeList()
		},
		methods: {
			query() {
				this.page = 1
				this.getRechargeList()
			},
			resetInfo() {
				this.form.keyWord = ''
				this.page = 1
				this.getRechargeList()
			},
			async del(row) {
				try {
					await ElMessageBox.confirm('确定删除吗?', '提示', {
						confirmButtonText: '确定',
						cancelButtonText: '取消',
						type: 'warning'
					}).then(async () => {
						const ret = await DeleteOilTopUp([{ id: row.id }])
						if (ret.code == 200) {
							Swall('success', '操作成功')
							this.getRechargeList()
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
			async getRechargeList() {
				const ret = await GetOilTopUpPageList({
					size: this.size,
					current: this.page,
					cardNumber: this.form.keyWord
				})
				if (ret.code !== 200) {
					return ElMessage.warning('请求失败')
				}
				this.rechargeList = ret.data.records
				this.rechargeList = this.rechargeList.map((v) => {
					v.topUpDate = moment(v.topUpDate).format('YYYY-MM-DD')
					return v
				})
				this.total = ret.data.total
			},
			sizeChange(e) {
				this.page = 0
				this.size = e
				this.getRechargeList()
			},
			pageChange(e) {
				this.page = e
				this.getRechargeList()
			}
		}
	}
</script>

<style></style>
