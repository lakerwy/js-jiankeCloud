<template>
	<div class="talk">
		<ul>
			<li v-for="(item, index) in talkList" :key="index">
				<div class="talkItem" :class="item.type == 'right' ? 'msg-right' : ''">
					<div class="message">
						{{ item.message }}
						<div v-if="item.attach?.length" class="attachList">
							<div
								v-for="(temp, j) in item.attach"
								:key="j"
								class="attach-item cursor-pointer"
								@click="handleDowLoad(temp.fileId)"
							>
								<img v-if="tool.isImg(temp.name)" :src="temp.url" alt="" />
								<div v-else><download-outlined style="margin-left: 8px" />{{ temp.name }}</div>
							</div>
						</div>
					</div>
					<div class="date">{{ item.date }}</div>
				</div>
			</li>
		</ul>
	</div>
	<Panel />
</template>

<script setup>
	import Panel from './Panel.vue'
	import tool from '@/utils/tool'
	const props = defineProps({
		messageList: {
			type: Array,
			default: () => []
		}
	})
	const talkList = ref([])
	watch(
		() => props.messageList,
		(newVal) => {
			if (newVal?.length > 0) {
				console.log(newVal, 'newVal')
				const temp = []
				newVal.forEach((item) => {
					if (item.opinion) {
						temp.push({
							message: item.opinion,
							date: item.opinionTime,
							attach: item.attachmentsArr
						})
					}
					if (item.condition) {
						temp.push({
							message: item.condition,
							date: item.reviseDate,
							attach: item.reviseAttachmentsArr,
							type: 'right'
						})
					}
				})
				talkList.value = temp
			}
		}
	)
	function handleDowLoad(fileId) {
		const baseUrl = import.meta.env.VITE_API_BASEURL
		window.open(`${baseUrl}/api/webapp/dev/file/download?id=${fileId}`)
	}
</script>

<style lang="scss" scoped>
	ul li {
		list-style: none;
	}
	.talk {
		padding: 10px 20px;
		width: 100%;
		height: 500px;
		border: 1px solid #c0c0c0;
		overflow-y: auto;
		.talkItem {
			.message {
				$tColor: rgba(245, 245, 245, 1);
				display: inline-block;
				max-width: 70%;
				background: $tColor;
				line-height: 1.3;
				padding: 10px;
				border-radius: 5px;
				position: relative;
				&:after {
					left: -11px;
					top: 50%;
					transform: translateY(-50%);
					content: '';
					position: absolute;
					width: 0;
					height: 0;
					border-style: solid;
					border-width: 6px 6px 6px 6px; /* 上 右 下 左 */
					border-color: transparent $tColor transparent transparent;
				}
			}
			.date {
				color: #999;
				font-size: 12px;
				margin: 5px 0;
			}
		}
		.msg-right {
			text-align: right;
			.message {
				text-align: left;
				$mColor: rgba(24, 144, 255, 1);
				background: $mColor;
				color: white;
				&:after {
					left: auto;
					right: -11px;
					border-color: transparent transparent transparent $mColor;
				}
			}
		}
		.attachList {
			.attach-item {
				margin-top: 8px;
				img {
					max-width: 300px;
					display: inline-block;
				}
			}
		}
	}
	::-webkit-scrollbar {
		width: 5px;
		height: 5px;
	}
</style>
