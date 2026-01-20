load('config.js');
function execute(url) {
    url = url.replace(/^(?:https?:\/\/)?(?:[^@\n]+@)?(?:www\.)?([^:\/\n?]+)/img, BASE_URL);
    let doc = fetch(url).html();
    let el = doc.select(".row-content-chapter li a")
    console.log(el)
    const data = [];
    el.forEach(e => {
        //console.log(e)
        data.unshift({
            name: e.text(),
            url: e.attr("href"),
            host: BASE_URL
        })
    });
    return Response.success(data);
}