<template>
	<div class="qiandaoForm">
		<el-form ref="qiandaoRef" label-position="left" label-width="80px">
			<el-form-item label="会议主题" prop="name">
				{{ detail.theme }}
			</el-form-item>
			<el-form-item label="会议时间" prop="name">
				{{ detail.timeText }}
			</el-form-item>

			<el-form-item label="签到人" prop="name">
				<el-input v-model="name" placeholder="请输入姓名"></el-input>
			</el-form-item>

			<el-form-item label="手机号" prop="phone">
				<el-input v-model="phone" placeholder="请输入手机号"></el-input>
			</el-form-item>
		</el-form>

		<div class="action-circle" @click="add">
			<div class="connection-text">签到</div>
		</div>
	</div>
</template>

<script setup name="qiandao">
	import { useRoute } from 'vue-router'
	import rezApi from '@/api/xingz/rezApi'
	import usersignApi from '@/api/xingz/usersignApi'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'

	// 会议 id
	const route = useRoute()
	const rezId = ref(route.query?.rezId)

	const detail = ref({
		timeText: '',
		theme: ''
	})
	const name = ref('')
	const phone = ref('')

	// 会议详情
	async function getDetail(id) {
		let params = { id: id }
		const ret = await rezApi.detail(params)

		detail.value = ret.data
		let beginText = detail.value.beginTime ? moment(detail.value.beginTime).format('MM-DD HH:mm') : ''
		let endText = detail.value.endTime ? ' ~ ' + moment(detail.value.endTime).format('HH:mm') : ''
		detail.value.timeText = beginText + endText
		console.log('getDetail', ret)
	}

	const phoneRegex = /^1[3456789]\d{9}$/
	async function add() {
		if (!name.value || !phone.value) {
			Swal({
				icon: 'error',
				text: '请填写姓名和手机号',
				button: false,
				timer: 2000
			})
			return
		}
		if (!phoneRegex.test(phone.value)) {
			Swal({
				icon: 'error',
				text: '请输入正确手机号',
				button: false,
				timer: 1000
			})
			return
		}
		const ret = await usersignApi.edit({
			conferenceConfigId: detail.value.conferenceConfigId,
			conferenceConfigName: detail.value.theme,
			rezId: rezId.value,
			userSignName: name.value,
			phone: phone.value,
			isSign: 1
		})

		if (ret.code == 200) {
			Swal({
				icon: 'success',
				text: '签到成功',
				button: false,
				timer: 60000
			})
		} else {
			Swal({
				icon: 'error',
				text: ret.msg,
				button: false,
				timer: 60000
			})
		}
	}
	onMounted(async () => {
		if (!rezId.value) {
			Swal({
				icon: 'error',
				text: '信息错误',
				button: false,
				timer: 60000
			})
			return
		}
		await getDetail(rezId.value)
	})
</script>
<style lang="scss" scoped>
	.qiandaoForm {
		width: 100%;
		padding: 22px;
	}

	.action-circle {
		width: 120px;
		height: 120px;

		border-radius: 60px;
		text-align: center;
		margin: auto;
		margin-top: 56px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		background: linear-gradient(0deg, #3fa8ff 0%, #2a7fb5 100%);
		color: white;
		.connection-text {
			margin-bottom: 6px;
			font-size: 22px;
		}
	}

	.daka-status {
		background: #3992ee;
	}
</style>
