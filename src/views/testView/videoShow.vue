<template>
	<div class="index">
		<div class="indexContent">
			<!-- 侧边栏 -->
			<div class="container-side">
				<!-- 头像 -->
				<div class="avatar">
					<el-avatar shape="square" :size="40" :src="avatar" />
				</div>
				<!-- 菜单 -->
				<div class="menu">
					<a-menu v-model:selectedKeys="selectedKeys" mode="inline" theme="dark" :inline-collapsed="true">
						<a-menu-item key="1">
							<template #icon>
								<comment-outlined />
							</template>
						</a-menu-item>
						<a-menu-item key="2">
							<template #icon>
								<team-outlined />
							</template>
						</a-menu-item>
					</a-menu>
				</div>
			</div>
			<!-- 消息栏 -->
			<div class="container-catalog">
				<!-- 搜索 -->
				<div class="catalog-search">
					<el-input v-model="searchKey" placeholder="搜索" size="normal" clearable></el-input>
				</div>
				<!-- 目录 -->
				<div class="catalog-content">
					<div class="catalog-content-li">
						<div class="catalog-content-avatar">
							<el-avatar shape="square" :size="40" :src="avatar" />
						</div>
						<div class="catalog-content-li-user">
							<div class="catalog-content-li-info">
								<div class="catalog-content-li-user-name">卢开明</div>
								<div class="catalog-content-li-user-time">07：24</div>
							</div>
							<div class="catalog-content-li-last-msg">2222</div>
						</div>
					</div>
				</div>
			</div>
			<!-- 内容 -->
			<div class="container-content">
				<div class="content-header"></div>
				<div class="content-center">
					<div class="messages"></div>
					<div class="message-input">
						<div class="iconArea"></div>
						<textarea class="textArea" placeholder="输入消息..."></textarea>
						<div class="send-msg-bto">
							<el-button type="primary">发送</el-button>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'

	const userInfo = ref(tool.data.get('USER_INFO'))

	const selectedKeys = ref(['1'])

	const avatar = ref(userInfo.value.avatar)
	const searchKey = ref('')
</script>

<style lang="scss" scoped>
	:deep() .ant-menu-item {
		border-radius: 2px;
	}
	.indexContent {
		padding: 0px;
		height: calc(-200px + 100vh);
		width: 1100px;
		border: 1px solid rgba(0, 0, 0, 0.1);
		overflow: hidden;
		display: flex;
		.container-side {
			width: 65px;
			background-color: #001529;
			display: flex;
			flex-direction: column;
			align-items: center;
			flex-grow: 0;
			.avatar {
				margin-top: 20px;
				margin-bottom: 10px;
			}
			.menu {
				.ant-menu {
					width: 65px;
					padding: 0 3px 0 3px;
				}
			}
		}
		.container-catalog {
			flex-grow: 0;
			width: 230px;
			border-right: 1px solid rgba(0, 0, 0, 0.1);
			height: 100%;
			.catalog-search {
				width: 100%;
				height: 60px;
				padding-left: 10px;
				padding-right: 10px;
				text-align: center;
				display: flex;
				justify-content: center;
				flex-direction: column-reverse;
				border-bottom: 1px solid rgba(0, 0, 0, 0.1);
			}
			.catalog-content {
				height: calc(100vh - 263px);
				overflow-y: auto;
				overflow-x: hidden;
				-ms-overflow-style: none;
				scrollbar-width: none;
				.catalog-content-li {
					background-color: #fff;
					border-bottom: 1px solid rgba(0, 0, 0, 0.06);
					display: flex;
					cursor: pointer;
					height: 60px;
					.catalog-content-avatar {
						margin: 10px;
						flex-grow: 0;
					}
					.catalog-content-li-user {
						margin: 10px 10px 0 0px;
						display: flex;
						flex-direction: column;
						flex-grow: 1;
						.catalog-content-li-info {
							display: flex;
							justify-content: space-between;
							.catalog-content-li-user-time {
								float: right;
								color: #b3b3b3;
							}
						}

						.catalog-content-li-last-msg {
							font-size: 12px;
							color: #b3b3b3;
							white-space: nowrap;
							overflow: hidden;
							text-overflow: ellipsis;
							width: 120px;
						}
					}
				}
			}
		}
		.container-content {
			flex-grow: 1;
			.content-header {
				width: auto;
				height: 60px;
				border-bottom: 1px solid rgba(0, 0, 0, 0.1);
			}
			.content-center {
				display: flex;
				flex-direction: column;
				height: 90%;
			}
		}
		.content-center {
			.messages {
				flex: 1;
				padding: 16px;
				overflow-y: auto;
				display: flex;
				flex-direction: column;
				width: 100%;
				overflow-x: auto;
			}
			.message-input {
				padding: 5px 10px 10px;
				// display: flex;
				// flex-wrap: wrap;
				border-top: 1px solid #f0f0f0;
				.iconArea {
					display: flex;
					min-height: 20px;
				}
				.textArea {
					overflow-y: hidden;
					border: none;
					height: 96px;
					width: 100%;
					resize: none;
					min-height: 96px;
					max-height: 184px;
				}
				.send-msg-bto {
					justify-content: flex-end;
					display: flex;
					flex: 1;
				}
			}
		}
	}
</style>
