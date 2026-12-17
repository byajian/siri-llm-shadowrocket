$done({
	response: {
		status: 200,
		headers: {
			"Content-Type": "text/html; charset=utf-8",
			"Cache-Control": "no-cache"
		},
		body: "<!doctype html><html lang=\"zh-CN\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Nextin 脚本探针</title></head><body style=\"font-family:-apple-system,sans-serif;padding:32px;line-height:1.6;background:#f5f5f7;color:#111\"><h2>Nextin 静态脚本已执行</h2><p>如果你看到这个页面，说明 Nextin 能下载并执行远程 JavaScript，也能返回本地 mock 响应。</p></body></html>"
	}
});
