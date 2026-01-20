load('config.js');

function execute(url, page) {
    if (!page) page = '1';
    let response = fetch("https://api.omegascans.org/query?page="+page+"&perPage=20&series_type=Comic&query_string=&orderBy=updated_at&adult=true&order=desc&status=All&tags_ids=%5B%5D");
    if (response.ok) {
        let doc = response.json().data;
        var data = [];
        console.log(doc)
        
        doc.forEach(e=> {;
            data.push({
                cover:e.thumbnail,
                description:e.description,
                name:e.title,
                link: e.series_slug+"=="+e.id,
                host: BASE_URL
            })
        })
        var next = parseInt(page, 10) + 1;
        return Response.success(data, next.toString());
    }
    return null;
}