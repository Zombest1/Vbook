load('config.js');
function execute(key, page) {
    key=encodeURI(key)
    console.log(key)
    let response = fetch("https://api.omegascans.org/query?adult=true&query_string="+key)
    if (response.ok) {
        let comiclist = [];
        response.json().data.forEach(item => {
            comiclist.push({
                name: item.title,
                cover:item.thumbnail,
                description :item.description,
                link: item.series_slug+"=="+item.id,
                
                host: BASE_URL
            });
        });
        return Response.success(comiclist);
    }
    return null;
}