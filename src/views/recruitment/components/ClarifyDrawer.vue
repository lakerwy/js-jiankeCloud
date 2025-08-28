<template>
	<a-drawer
		v-model:visible="drawer"
		:with-header="false"
		:destroy-on-close="true"
		width="1100"
		@closed="resetInfo"
		:closable="false"
	>
		<div style="padding: 10px 0 0 30px">
			<div style="margin-bottom: 10px">
				<el-button v-if="actionType !== 'see'" type="primary" class="el-icon-circle-check" @click="save">
					保存</el-button
				>
				<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
			</div>
			<div id="printArea" style="width: 999px">
				<el-form size="large" :disabled="actionType == 'see'">
					<h4>基础信息</h4>
					<jk-form>
						<tr>
							<jk-form-item label="标题" required>
								<el-input placeholder="" v-model="formData.title"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="上级公告" required>
								<el-select
									remote
									filterable
									clearable
									:remote-method="remoteMethod"
									v-model="formData.noticeId"
									value-key="id"
									@change="setItems"
								>
									<el-option v-for="item in selsetList" :key="item.id" :label="item.title" :value="item.id"></el-option>
								</el-select>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="澄清内容" required>
								<el-input placeholder="" v-model="formData.content"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="其他要求">
								<el-input placeholder="" v-model="formData.demand"></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
					<h4>相关附件</h4>
					<jk-form>
						<tr>
							<jk-form-item label="上级公告相关附件">
								<XnNewUpload v-model="formData.noticeAttach" :disabled="true"></XnNewUpload>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="澄清公告相关附件">
								<XnNewUpload v-model="formData.clarifyAttach" :disabled="isDisabled"></XnNewUpload>
							</jk-form-item>
						</tr>
					</jk-form>
				</el-form>
			</div>
		</div>
	</a-drawer>
</template>

<script setup>
	import bidPriceApi from '@/api/recruitment/bidPriceApi'
	import { nextTick } from 'vue'
	import tool from '@/utils/tool'
	import clarifyApi from '@/api/recruitment/clarifyAip'
	import { Swall } from '@/utils/common'
	import { useRoute } from 'vue-router/dist/vue-router'

	const props = defineProps({
		actionType: {
			type: String,
			default: ''
		},
		clarifyFormData: {
			type: Object,
			default: () => {
				return {}
			}
		}
	})
	const drawer = ref(false)
	const formData = ref({})
	watch(
		() => drawer.value,
		(newVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = {
						...props.clarifyFormData
					}
				})
			} else {
				formData.value = {}
			}
		}
	)
	const selsetList = ref([])
	async function remoteMethod(query) {
		const typeObj = {
			竞价澄清: '竞价公告',
			询价澄清: '询价公告',
			招标澄清: '招标公告'
		}
		const ret = await bidPriceApi.page({
			title: query,
			size: 20,
			current: 1,
			type: typeObj[bidType]
		})
		if (ret.code == 200) {
			nextTick(() => {
				selsetList.value = ret.data.records
			})
		}
	}
	function setItems(item) {
		nextTick(() => {
			let temp = selsetList.value.filter((i) => {
				return i.id == item
			})
			if (temp.length > 0) {
				formData.value.noticeAttach = temp[0].attach
			}
		})
	}
	//保存
	const route = useRoute()
	const bidType = route.meta.title
	const emit = defineEmits(['freshData'])
	async function save() {
		let formDataFmt = {
			...formData.value,
			type: bidType
		}
		let rules = ['title', 'noticeId', 'content']
		console.log(formDataFmt)
		tool.checkRequired(rules, formDataFmt)
		const ret = props.actionType == 'edit' ? await clarifyApi.edit(formDataFmt) : await clarifyApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			drawer.value = false
			emit('freshData', ret)
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	onBeforeMount(() => {
		nextTick(async () => {
			await remoteMethod()
		})
	})
	defineExpose({
		drawer
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(#printArea .table-container table.table-layout) {
		width: 100%;
	}
	:deep(.el-dialog) {
		.el-dialog__body {
			padding: 0;
		}
		.el-dialog__header {
			text-align: center;
		}
	}
</style>
