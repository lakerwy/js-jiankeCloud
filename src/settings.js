module.exports = {
	title: '建科云',
	fileActionNew: 'https://api.hbjkjt.com/api/attach/newUploadAttach', // 全路径
	fileActionNewTest: 'https://files.hbjkjt.com/attach/fileUpload', // 附件ID
	fileActionCommon: 'https://api.hbjkjt.com/api/attach/CommUploadAttach',
	fileActionCommonTest: 'https://test.hbjkjt.com/api/attach/CommUploadAttach',
	/**
	 * @type {boolean} true | false
	 * @description Whether show the settings right-panel
	 */
	showSettings: true,

	/**
	 * @type {boolean} true | false
	 * @description Whether need tagsView
	 */
	tagsView: true,

	/**
	 * @type {boolean} true | false
	 * @description Whether fix the header
	 */
	fixedHeader: false,

	/**
	 * @type {boolean} true | false
	 * @description Whether show the logo in sidebar
	 */
	sidebarLogo: false,

	/**
	 * @type {string | array} 'production' | ['production', 'development']
	 * @description Need show err logs component.
	 * The default is only used in the production env
	 * If you want to also use it in dev, you can pass ['production', 'development']
	 */
	errorLog: 'production'
}
