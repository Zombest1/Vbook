load('config.js');
function execute(url) {
    let response = fetch(url);
    if (response.ok) {
        let doc = response.html();
        let imgs = [];
        console.log(doc)
        doc.select(".container .flex.flex-col.justify-center.items-center img").forEach(e => {
            let url = e.attr("data-src").trim();
            if (!url) {
                url = e.attr("data-lazy-src").trim();
            }
            if (!url) {
                url = e.attr("src").trim();
            }
            imgs.push(url);
        });
        return Response.success(imgs);
    }
    return null;
}