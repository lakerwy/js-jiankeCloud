<template>
	<div class="ecardBox">
		<el-form
			v-if="user.category == 'DEPT'"
			ref="formEcard"
			class="formEcard"
			label-width="120px"
			:model="ecardInfo"
			:rules="ecardRules"
		>
			<el-form-item label="手机1" prop="phone">
				<el-input v-model="ecardInfo.phone" />
			</el-form-item>
			<el-form-item label="手机2" prop="postalCode">
				<el-input v-model="ecardInfo.postalCode" />
			</el-form-item>
			<el-form-item label="邮箱" prop="email">
				<el-input v-model="ecardInfo.email" />
			</el-form-item>
			<el-form-item label="显示职务名称" prop="position">
				<el-input v-model="ecardInfo.position" />
			</el-form-item>

			<el-form-item label="自定义头衔">
				<el-input v-model="ecardInfo.proHonors" placeholder="多个头衔请用空格分开" />
				<span style="color: #f56c6c">多个头衔请用空格分开</span>
			</el-form-item>

			<el-form-item label="纸质名片扫描件" v-if="false">
				<div class="box-center" style="min-height: 100px">
					<el-upload
						class="upload-demo"
						accept="image/*"
						:headers="uploadHeaders"
						:action="fileAction"
						:show-file-list="false"
						:before-upload="beforeUpload"
						:on-preview="handlePreview"
						:on-remove="handleRemove"
						:before-remove="beforeRemove"
						:on-exceed="handleExceed"
						:file-list="fileList"
						:on-success="handleSuccess"
						:data="{ FileType: 'scan' }"
					>
						<img v-if="ecardInfo.perCardUrl" class="wxQrcode" :src="ecardInfo.perCardUrl" />
						<!-- <i v-else class="el-icon-plus image-uploader-icon" /> -->
						<!--el-button size="small" type="primary">修改头像</el-button-->
					</el-upload>
				</div>
			</el-form-item>

			<el-form-item label="电子名片照片" class="itemCardImg" style="margin-bottom: 0px">
				<el-upload
					class="upload-ecard"
					ref="cardImg"
					accept="image/*"
					:show-file-list="false"
					:action="fileAction"
					:headers="uploadHeaders"
					:auto-upload="false"
					:file-list="cardImgList"
					:on-change="changeUpload"
					:data="{ FileType: 'ecard' }"
				>
					<!--el-button slot="trigger" size="small" type="primary"
          >修改</el-button-->
					<img v-if="ecardInfo.cardImgUrl" class="wxQrcode" :src="ecardInfo.cardImgUrl" />
					<!-- <i v-else class="el-icon-plus image-uploader-icon" /> -->
					<!-- <plus-outlined v-else class="image-uploader-icon" /> -->
					<div v-else class="image-uploader-icon"></div>
					<!-- <img src="https://yun.hbjkjt.com/assets/card/banShenXinag.png" v-else class="image-uploader-icon" /> -->
					<img class="ecardRight" :src="ecardRight" />
				</el-upload>
				<div class="btnCardImg" v-show="btnCardImgStatus">
					<el-button type="warning" plain @click="delCardimg()">删除照片</el-button>
				</div>
			</el-form-item>
			<el-form-item>
				<span style="color: #f56c6c">名片照片展示比例为 3:4</span>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="submit"> 保存 </el-button>
			</el-form-item>
			<!--  test照片 -->
		</el-form>

		<!-- vueCropper 剪裁图片实现-->
		<el-dialog title="图片剪裁" v-model="dialogVisible">
			<div class="cropper-content">
				<div class="cropper" style="text-align: center">
					<VueCropper
						ref="cropper"
						:img="option.img"
						:outputSize="option.size"
						:outputType="option.outputType"
						:info="true"
						:full="option.full"
						:canMove="option.canMove"
						:canMoveBox="option.canMoveBox"
						:original="option.original"
						:autoCrop="option.autoCrop"
						:fixed="option.fixed"
						:fixedNumber="option.fixedNumber"
						:centerBox="option.centerBox"
						:infoTrue="option.infoTrue"
						:fixedBox="option.fixedBox"
					></VueCropper>
				</div>
			</div>
			<div class="dialog-footer">
				<el-button @click="dialogVisible = false">取 消</el-button>
				<el-button type="primary" @click="finish" :loading="loading">确认</el-button>
			</div>
		</el-dialog>
	</div>
</template>

<script>
	import { getCardByUserid, addEcards, updateEcards } from '@/api/yun/card'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import request from '@/utils/requestWebapp'
	import tool from '@/utils/tool'
	// import test from './components/test.js'
	const baseUrl = import.meta.env.VITE_API_BASEURL
	const fileAction = `${baseUrl}/api/webapp/dev/attachment/fileUpload`
	export default {
		data() {
			return {
				user: tool.data.get('USER_INFO'),
				// fileAction: 'https://y2.hbjkjt.com/api/net/api/sys/attach/newUploadAttach',
				// fileAction: 'https://y2.hbjkjt.com/api/webapp/dev/file/uploadLocalReturnUrl',
				fileAction: fileAction,
				uploadHeaders: {
					Token: localStorage.getItem('TOKEN')
				},
				fileList: [],
				wxQrcode: '',
				cardStatus: true,
				// 电子名片头像裁剪
				ecardRight: 'https://yun.hbjkjt.com/assets/card/ecardRight.png',
				dialogVisible: false,
				cardImgList: [],
				btnCardImgStatus: false,
				fileinfo: '',
				option: {
					img: '', // 裁剪图片的地址
					info: true, // 裁剪框的大小信息
					outputSize: 1, // 裁剪生成图片的质量
					outputType: 'jpg', // 裁剪生成图片的格式
					canScale: true, // 图片是否允许滚轮缩放
					canMove: true,
					autoCrop: true, // 是否默认生成截图框
					autoCropWidth: 330, // 默认生成截图框宽度
					autoCropHeight: 440, // 默认生成截图框高度
					fixedBox: false, // 固定截图框大小 不允许改变
					fixed: true, // 是否开启截图框宽高固定比例
					fixedNumber: [3, 4], // 截图框的宽高比例
					full: true, // 是否输出原图比例的截图
					canMoveBox: true, // 截图框能否拖动
					original: false, // 上传图片按照原始比例渲染
					centerBox: false, // 截图框是否被限制在图片里面
					infoTrue: true // true 为展示真实输出图片宽高 false 展示看到的截图框宽高
				},
				picsList: [], //页面显示的数组
				// 防止重复提交
				loading: false,
				fileinfo: '',
				ecardInfo: {
					userId: '',
					userName: '',
					cardId: 0,
					phone: '',
					postalCode: '', // 该字段存备用手机号
					email: '',
					position: '',
					proHonors: '',
					perCardUrl: '',
					perWeiXinUrl: '',
					cardImgUrl: ''
				},
				ecardRules: {}
			}
		},

		mounted() {
			console.log('user', this.user)
			this.getCardByUserid()
		},
		methods: {
			async getCardByUserid() {
				const userid = this.user.id
				const data = {
					userId: userid
				}
				const ret = await getCardByUserid(data)

				if (ret.code === 200 || ret.status === true) {
					// 有电子名片
					if (ret.data && ret.data.cardId > 0) {
						this.ecardInfo = ret.data
						if (ret.data.cardImgUrl !== '' && ret.data.cardImgUrl !== null) {
							this.btnCardImgStatus = true
						}
					} else {
						// 无电子名片
						this.cardStatus = false
					}
					this.ecardInfo.userId = this.user.id
					this.ecardInfo.userName = this.user.name
				}
			},
			// 名片扫描件
			beforeUpload(file) {
				const size = file.size / 1024 / 1024
				if (size > 5) {
					ElMessage.error('文件不能大于 5MB')
					return
				}
			},
			// 新增电子名片
			async addEcards(type = '') {
				const ret = await addEcards(this.ecardInfo)

				if (ret.code === 200 || ret.status === true) {
					this.cardStatus = true

					ElMessage.success('操作成功')
					this.getCardByUserid()
				} else {
					Swall('error', ret.data.message)
				}
			},
			// 更新电子名片
			async updateEcards(type = '') {
				const ret = await updateEcards(this.ecardInfo)

				if (ret.code === 200 || ret.status === true) {
					if (type === 'info') {
						Swall('success', '修改名片成功')
					}

					if (type === 'scan') {
						Swall('success', '修改名片扫描件成功')
					}

					if (type === 'ecard') {
						Swall('success', '修改名片照片成功')
					}

					this.getCardByUserid()
				} else {
					Swall('error', ret.data.message)
				}
			},
			handleSuccess(res, file) {
				const fileRes = res.data

				const fileObj = fileRes[0]
				console.log(fileObj)
				this.ecardInfo.perCardUrl = fileObj.previewUrl

				if (this.cardStatus) {
					this.updateEcards('scan')
				} else {
					this.addEcards('scan')
				}
			},
			handleError(err, file, fileList) {
				Swall('error', '微信二维码失败，请重新修改')
			},
			handleRemove(file, fileList) {
				console.log(file, fileList)
			},
			handlePreview(file) {
				console.log(file)
			},
			handleExceed(files, fileList) {
				ElMessage.error(`本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`)
			},
			beforeRemove(file, fileList) {},
			// 删除头像
			delCardimg() {
				this.ecardInfo.cardImgUrl = ''

				this.updateEcards('ecard')
			},
			/**
			 * 电子名片头像
			 */
			changeUpload(file, fileList) {
				const isLt5M = file.size / 1024 / 1024 < 5
				if (!isLt5M) {
					ElMessage.error('上传文件大小不能超过 5MB!')
					return false
				}

				// 名片头像
				const files = file.raw
				this.fileinfo = file
				var reader = new FileReader()

				reader.onload = async (e) => {
					let data
					if (typeof e.target.result === 'object') {
						// 把Array Buffer转化为blob 如果是base64不需要
						data = window.URL.createObjectURL(new Blob([e.target.result]))
					} else {
						data = e.target.result
					}

					this.option.img = data
					this.dialogVisible = true
				}

				reader.readAsArrayBuffer(files)
			},
			// 点击裁剪，这一步是可以拿到处理后的地址
			finish() {
				const that = this
				this.$refs.cropper.getCropBlob((data) => {
					// const fileName = "ecard" + this.fileinfo.uid
					const fileName = that.fileinfo.name
					const fileType = that.fileinfo.type
					that.loading = true
					that.cardImgList = [{ name: fileName, url: data }]

					let formData = new FormData()
					formData.append('FileType', 'ecard')

					// Blob 转 文件
					const fileObj = [fileName, fileType]
					const fileNew = new File([data], fileName, fileType)
					formData.append('file', fileNew)

					new Promise((resolve, reject) => {
						request({
							url: that.fileAction,
							method: 'post',
							headers: { 'Content-Type': 'multipart/form-data' },
							data: formData
						})
							.then((res) => {
								if (res.code === 200 || res.status === true) {
									const fileRes = res.data
									const fileObj = fileRes[0]
									// that.ecardInfo.cardImgUrl = fileObj.attachPath
									that.ecardInfo.cardImgUrl = fileObj.previewUrl
									// 修改名片头像
									if (that.cardStatus) {
										that.updateEcards('ecard')
									} else {
										that.addEcards('ecard')
									}

									that.dialogVisible = false
									that.loading = false
								} else {
									Swall('error', '图片失败，请重新修改')
								}
							})
							.catch((error) => {
								console.log(error)
							})
					})
				})
			},

			// 保存电子名片
			submit() {
				this.$refs.formEcard.validate((valid) => {
					if (valid) {
						if (this.cardStatus) {
							this.updateEcards('info', this.ecardInfo)
							ElMessage.success('保存成功')
						} else {
							this.addEcards('info', this.ecardInfo)
							ElMessage.success('保存成功')
						}
					}
				})
			}
		}
	}
</script>
<style lang="scss" scoped>
	.ecardBox {
		.wxQrcode {
			width: 132px;
		}

		.ecardRight {
			width: 167px;
			height: 176px;
		}
		.image-uploader-icon {
			font-size: 28px;
			color: #8c939d;
			width: 125.25px;
			height: 176px;
			line-height: 120px;
			text-align: center;
			background-image: url(https://yun.hbjkjt.com/assets/card/banShenXinag.png);
			background-repeat: no-repeat;
			background-position: bottom;
			background-size: contain;
			background-color: #aaaaaa;
		}

		.cropper-content {
			.cropper {
				width: 540px;
				height: 540px;
			}
		}

		.itemCardImg .el-form-item__content {
			.btnCardImg {
				display: flex;
				align-items: flex-end;
				margin-left: 22px;
				margin-bottom: 12px;
			}
		}
	}
</style>
