<template>
	<div class="indexArea">
		<iframe class="indexContent" :src="imUrl" width="100%" height="100%"></iframe>
		<div class="indexClose" @click="closeChat">
			<close-outlined />
		</div>
		<!--		<div class="indexContent">-->
		<!--			&lt;!&ndash; 侧边栏 &ndash;&gt;-->
		<!--			<div class="container-side">-->
		<!--				&lt;!&ndash; 头像 &ndash;&gt;-->
		<!--				<div class="avatar">-->
		<!--					<el-avatar shape="square" :size="40" :src="avatar" />-->
		<!--				</div>-->
		<!--				&lt;!&ndash; 菜单 &ndash;&gt;-->
		<!--				<div class="menu">-->
		<!--					<a-menu v-model:selectedKeys="selectedKeys" mode="inline" theme="dark" :inline-collapsed="true">-->
		<!--						<a-menu-item key="1">-->
		<!--							<template #icon>-->
		<!--								<comment-outlined />-->
		<!--							</template>-->
		<!--						</a-menu-item>-->
		<!--						<a-menu-item key="2">-->
		<!--							<template #icon>-->
		<!--								<team-outlined />-->
		<!--							</template>-->
		<!--						</a-menu-item>-->
		<!--					</a-menu>-->
		<!--				</div>-->
		<!--			</div>-->
		<!--			&lt;!&ndash; 消息栏 &ndash;&gt;-->
		<!--			<div class="container-catalog">-->
		<!--				&lt;!&ndash; 搜索 &ndash;&gt;-->
		<!--				<div class="catalog-search">-->
		<!--					<el-input v-model="searchKey" placeholder="搜索" size="normal" clearable></el-input>-->
		<!--				</div>-->
		<!--				&lt;!&ndash; 目录 &ndash;&gt;-->
		<!--				<div class="catalog-content">-->
		<!--					<div class="catalog-content-li is-active">-->
		<!--						<div class="catalog-content-avatar">-->
		<!--							<el-avatar shape="square" :size="40" :src="avatar" />-->
		<!--						</div>-->
		<!--						<div class="catalog-content-li-user">-->
		<!--							<div class="catalog-content-li-info">-->
		<!--								<div class="catalog-content-li-user-name">卢开明</div>-->
		<!--								<div class="catalog-content-li-user-time">07:24</div>-->
		<!--							</div>-->
		<!--							<div class="catalog-content-li-last-msg">2222</div>-->
		<!--						</div>-->
		<!--					</div>-->
		<!--				</div>-->
		<!--			</div>-->
		<!--			&lt;!&ndash; 内容 &ndash;&gt;-->
		<!--			<div class="container-content">-->
		<!--				<div class="content-header">-->
		<!--					<div class="content-header-title">卢开明</div>-->
		<!--					<div class="content-header-close" @click="closeChat"><close-outlined /></div>-->
		<!--				</div>-->
		<!--				<div class="content-center">-->
		<!--					<div class="messages">-->
		<!--						<div class="my-message message-item">-->
		<!--							<div class="message-avatar">-->
		<!--								<el-avatar shape="square" :size="35" :src="avatar" />-->
		<!--							</div>-->
		<!--							<div class="message-box-column">-->
		<!--								&lt;!&ndash; <div class="message-sender">-->
		<!--									<span class="font-[600] mr-2">卢开明</span>-->
		<!--									<span>2024-07-10 10:10:10</span>-->
		<!--								</div> &ndash;&gt;-->
		<!--								<div class="message-content">-->
		<!--									<div class="box2">-->
		<!--										<p class="message-text">2222</p>-->
		<!--									</div>-->
		<!--								</div>-->
		<!--							</div>-->
		<!--						</div>-->
		<!--					</div>-->
		<!--					<div class="message-input">-->
		<!--						<div class="iconArea"></div>-->
		<!--						<textarea class="textArea" placeholder="输入消息..."></textarea>-->
		<!--						<div class="send-msg-bto">-->
		<!--							<el-button type="primary">发送</el-button>-->
		<!--						</div>-->
		<!--					</div>-->
		<!--				</div>-->
		<!--			</div>-->
		<!--		</div>-->
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import { globalStore } from '@/store'
	import { nextTick } from 'vue'
	const store = globalStore()
	const userInfo = ref(tool.data.get('USER_INFO'))

	const viteImUrl = import.meta.env.VITE_IM_URL
	const imUrl = ref()
	if (userInfo.value?.account) {
		imUrl.value = `${viteImUrl}/#/chat?phonenumber=${userInfo.value.account}&nickname=${
			userInfo.value.name
		}&TOKEN=${tool.data.get('TOKEN')}`
	}
	console.log(imUrl.value, 'imUrl')
	const selectedKeys = ref(['1'])

	const avatar = ref(userInfo.value?.avatar)
	const searchKey = ref('')
	function closeChat() {
		store.chatDialogOpen = false
	}
</script>

<style lang="scss" scoped>
	@import './imStyle.scss';
	.indexClose {
		position: absolute;
		top: 6px;
		right: 16px;
		color: white;
		font-size: 18px;
		cursor: pointer;
	}
</style>
