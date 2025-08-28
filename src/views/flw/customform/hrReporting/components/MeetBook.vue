<template>
	<div class="meetBook">
		<div class="left" ref="leftRef">
			<!-- style="font-size: 13px; white-space: pre-wrap; word-break: break-all" -->
			<h4>一、<span v-html="formData.visitUnit?.replace(/\s/g, '<br />')"></span></h4>
			<ul v-show="formData.visitList?.length" class="list">
				<li v-for="(item, index) in formData.visitList" :key="index">
					<span class="name" v-html="setTwoText(item.userName)"></span>
					<div class="content">
						{{ item.dept }}
					</div>
				</li>
			</ul>
			<h4>二、湖北建科科技集团有限公司</h4>
			<ul class="list">
				<li v-for="(item, index) in formData.ourUserList" :key="index">
					<span class="name" v-html="setTwoText(item.userName)"></span>

					<div class="content">{{ item.dept }}</div>
				</li>
			</ul>
		</div>
		<div class="right">
			<h4>
				一、会议时间：<span
					>{{ formData.meetDate ? moment(formData.meetDate).format('YYYY年MM月DD日') : '' }}

					<span class="time">{{ formData.meetTime?.[0] ? formData.meetTime?.join(' - ') : '' }}</span>
					<!-- <span class="time">{{ setMeetTime(formData.meetTime) }}</span> -->
				</span>
			</h4>

			<h4>
				二、会议地点：<span>{{ formData.meetPlace }}</span>
			</h4>
			<h4>
				三、会议主持：<span>{{ formData.meetDirect }}</span>
			</h4>
			<h4>四、会议流程：</h4>
			<ul class="list">
				<li v-for="(item, index) in flowList" :key="index">
					{{ item?.text }}
				</li>
			</ul>
		</div>
	</div>
</template>

<script setup name="MeetBook">
	import moment from 'moment'

	const props = defineProps({
		formData: {
			type: Object,
			default: () => {}
		}
	})
	const { formData } = toRefs(props)
	const flowList = computed(() => {
		if (formData.value.meetFlow) {
			return formData.value.meetFlow.split('\n').map((item) => {
				return {
					text: item
				}
			})
		} else {
			return []
		}
	})
	function setTwoText(str) {
		if (!str) return str
		let temp = str.replace(/\s+/g, '')
		if (temp.length == 2) {
			// 去掉空格后长度为2
			let array = temp.split('')
			temp = array.join('<i style="display: inline-block;width: 1em"></i>')
		}
		return temp
	}
	function setMeetTime(val) {
		if (val?.length) {
			let temp = val.map((item) => {
				return item.slice(0, 5)
			})
			return temp.join('-')
		}
		return val
	}
	const leftRef = ref(null)
	watch(
		() => formData.value.visitUnit,
		(newVal) => {
			nextTick(() => {
				if (leftRef.value) {
					leftRef.value.style.left = newVal.length >= 18 ? '12.1%' : '13.6%'
				}
			})
		},
		{ immediate: true } // 立即执行一次
	)
</script>

<style scoped lang="scss">
	ul,
	li {
		list-style: none;
	}
	.meetBook {
		$print-scale: 1;
		$meet-size: calc(11px * $print-scale);
		$meet-h4: calc(14px * $print-scale);
		width: 100%;
		height: 100%;
		//background: url('../img/bg-hxcfm.jpg');
		background-size: 100% 100%;
		font-family: serif;
		color: #282929;
		h4 {
			font-size: $meet-h4;
			font-weight: 600;
		}
		.list {
			margin-top: 4%;
			margin-bottom: 6%;
		}
		.left {
			position: absolute;
			left: 13.6%;
			top: 26%;
			width: calc(50% - 22.6%);
			ul {
				width: 100%;
			}
			li {
				width: 100%;
				font-size: $meet-size;
				//white-space: pre;
				line-height: 1.9em;
				.name {
					width: 21%;
					display: inline-block;
					//font-family: 'Microsoft YaHei';
					font-family: '黑体';
					i {
						display: inline-block;
						width: 1em;
					}
				}
				.content {
					vertical-align: top;
					width: 79%;
					display: inline-block;
				}
			}
		}
		.right {
			position: absolute;
			top: 26%;
			left: 61.7%;
			width: calc(50% - 18.2%);
			h4 {
				margin-bottom: 6%;
				> span {
					font-size: $meet-size;
					font-weight: 500;
				}
				&:nth-child(4) {
					margin-bottom: 0;
				}
			}
			li {
				font-size: $meet-size;
				line-height: 1.8em;
			}
			.time {
				letter-spacing: -0.4px;
			}
		}
	}
</style>
