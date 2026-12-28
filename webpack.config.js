const path = require('path');

module.exports = {
	mode: 'development',
	entry: {
		app: './index.js',
		'editor.worker': 'monaco-editor/editor/editor.worker.js',
		'json.worker': 'monaco-editor/languages/features/json/json.worker.js',
		'css.worker': 'monaco-editor/languages/features/css/css.worker.js',
		'html.worker': 'monaco-editor/languages/features/html/html.worker.js',
		'ts.worker': 'monaco-editor/languages/features/typescript/ts.worker.js'
	},
	output: {
		globalObject: 'self',
		filename: '[name].bundle.js',
		path: path.resolve(__dirname, 'public')
	},
	module: {
		rules: [
			{
				test: /\.css$/,
				use: ['style-loader', 'css-loader']
			},
			{
				test: /\.ttf$/,
				type: 'asset/resource'
			}
		]
	},
	devtool: 'cheap-module-source-map'
};
