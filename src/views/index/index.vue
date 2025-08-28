<template>
	<div style="background-color: rgb(240, 242, 245); padding-top: 10px; margin: -10px -10px 0 -10px">
		<a-row :gutter="10">
			<a-col :span="16">
				<!-- <topBar class="mb-2" /> -->
				<a-row :gutter="10">
					<a-col :span="12">
						<!-- <developShow class="mb-2" /> -->
						<imgShow class="mb-2" />
						<companyMaterials class="mb-2" />
					</a-col>
					<a-col :span="12">
						<headquartersOnline class="mb-2" />
						<branchRating class="mb-2" />
					</a-col>
				</a-row>
			</a-col>
			<a-col :span="8">
				<userInfo class="mb-2" />
				<ruleOnline class="mb-2" />
				<!--				<carOnline class="mb-2" />-->
				<!--				<miniMessage class="mb-2" />-->
			</a-col>
		</a-row>

		<el-dialog ref="dialogRef" v-model="dialogVisible" :before-close="handleClose" width="600" center destroy-on-close>
			<div>
				<el-text type="danger" size="large"> 【安全提示】您的密码安全等级过低，存在安全风险！请修改密码 ~</el-text>
			</div>
			<template #footer>
				<div class="dialog-footer">
					<el-button type="primary" @click="goModify()"> 去修改 </el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>

<script setup name="indexHome">
	import router from '@/router'
	import userInfo from './components/userInfo.vue'
	import topBar from './components/topBar.vue'
	import miniMessage from './components/miniMessage.vue'
	import carOnline from './components/carOnline.vue'
	import headquartersOnline from './components/headquartersOnline.vue'
	import ruleOnline from './components/ruleOnline.vue'
	import imgShow from './components/imgShow.vue'
	import developShow from './components/developShow.vue'
	import branchRating from './components/branchRating.vue'
	import companyMaterials from './components/companyMaterials.vue'
	import secondPwdApi from '@/api/info/secondPwdApi'
	import tool from '@/utils/tool'
	import { globalStore } from '@/store'
	const store = globalStore()
	const activeKey = ref('1')

	const dialogVisible = ref(false)

	function checkPwd() {
		if (tool.data.get('passwordVulnerable') && tool.data.get('passwordVulnerableSwitch')) {
			dialogVisible.value = true
		}
	}

	function goModify() {
		dialogVisible.value = false

		tool.data.set('passwordVulnerableSwitch', false)
		router.push({
			path: '/usercenter',
			query: { tab: 'accountBind', action: 'modify' }
		})
	}

	function handleClose() {
		dialogVisible.value = false
	}
	onBeforeMount(async () => {
		checkPwd()
	})
</script>
<style scoped>
	.ant-row {
		margin: 0 !important;
		row-gap: 0px;
	}
	.ant-col {
		min-width: 400px;
	}
</style>
