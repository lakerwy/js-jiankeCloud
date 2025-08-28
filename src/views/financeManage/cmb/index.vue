<template>
	<div>
		<el-card>
			<template #header>
				<div class="card-header">
					<span>账户管理 </span>
				</div>
			</template>
			<p>
				<el-button type="primary" @click="change('account', 'accounting')">账务查询</el-button>
				<el-button type="primary" @click="change('account', 'reconciliation')">银企对账</el-button
				><el-button type="primary" @click="change('account', 'third')">第三方账务查询</el-button>
			</p>
			<p>
				<el-button round v-for="item in btnAccount" :key="item" @click="reqApi(item)" style="margin-bottom: 18px">{{
					item.label
				}}</el-button>
			</p>
		</el-card>

		<el-card>
			<template #header>
				<div class="card-header">
					<span>支付结算 </span>
				</div>
			</template>
			<p>
				<el-button type="primary" @click="change('settle', 'transfer')">支付转账</el-button>
				<el-button type="primary" @click="change('settle', 'payroll')">代发代扣</el-button>
			</p>

			<p>
				<el-button round v-for="item in btnSettle" :key="item" @click="reqApi(item)" style="margin-bottom: 18px">{{
					item.label
				}}</el-button>
			</p>
		</el-card>

		<el-card>
			<template #header>
				<div class="card-header">
					<span>现金管理 </span>
				</div>
			</template>
			<p><el-button type="primary">交易管家（新）</el-button></p>
			<p>
				<el-button round v-for="item in btnCash" :key="item" @click="reqApi(item)" style="margin-bottom: 18px">{{
					item.label
				}}</el-button>
			</p>
		</el-card>

		<el-dialog title="招商银行云直连" v-model="dialogVisible">
			<div>
				<div style="text-align: center">{{ apiLabel }}</div>
				<pre> {{ responseData }}</pre>
			</div>
		</el-dialog>
	</div>
</template>

<script setup>
	import moment from 'moment'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import cmbApi from '@/api/finance/cmbApi'
	import { accountDict, settlementDict, cashDict } from './index'
	import { Swall } from '@/utils/common'

	const btnAccount = ref(accountDict['accounting'])
	const btnSettle = ref(settlementDict['transfer'])
	const btnCash = ref(cashDict['transaction'])
	function change(type, name) {
		if (type == 'account') btnAccount.value = accountDict[name]
		if (type == 'settle') btnSettle.value = settlementDict[name]

		console.log(type, accountDict[name])
	}
	const dialogVisible = ref(false)
	const apiLabel = ref()
	const responseData = ref()

	async function reqApi(item) {
		apiLabel.value = ''
		responseData.value = ''
		if (item.funcode) {
			apiLabel.value = item.label
			const ret = await cmbApi.api({
				funcode: item.funcode,
				body: item.body
			})

			responseData.value = ret.data
			dialogVisible.value = true
		} else {
			Swall('error', '开发中...')
		}
	}

	onMounted(async () => {})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.el-card {
		margin-bottom: 22px;
	}
</style>
