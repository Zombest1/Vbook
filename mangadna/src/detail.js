load('config.js');
function execute(url) {
    var doc = Http.get(url + "/").html()
    var info = doc.select(".centernav")
    return Response.success({
        name: info.select(".post-title h1").text(),
        cover: checkimg(info.select("img")),
        host: BASE_URL,
        author: info.select(".author-content a").text(),
        description: "",
        detail: String(info.select(".gallery_right .info > .i_text")).replace(/<[^>]+>/g,'').replace(/\n/,'<br>')
    })
}