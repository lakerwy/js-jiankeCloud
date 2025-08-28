import Markdown from 'markdown-it'
import highlight from 'highlight.js'

const mdOptions = {
	linkify: true,
	typographer: true,
	breaks: true,
	langPrefix: 'language-',
	// 代码高亮
	highlight(str, lang) {
		if (lang && highlight.getLanguage(lang)) {
			try {
				return '<pre class="hljs p-4 rounded-md "><code>' + highlight.highlight(lang, str).value + '</code></pre>'
			} catch (__) {}
		}
		return ''
	}
}

export const md = new Markdown(mdOptions)
