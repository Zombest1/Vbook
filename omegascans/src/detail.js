function execute(url) {
    url = url.replace(/==\d+$/, "");
    var doc = Http.get(url + "/").html()
    var info = doc.select("#content")
    return Response.success({
        name: info.select(".items-center h1").text(),
        cover: info.select("img").attr("src"),
        host: "https://hentaifox.com/",
        author: info.select(".text-muted-foreground.text-base").text(),
        description: info.select("div.text-muted-foreground").first().text()})
}