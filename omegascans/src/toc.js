load("config.js");
function execute(url) {
    let response = fetch(url);
    if (response.ok) {
        let doc = response.json().data;
        console.log(doc)
            let list = [];
            doc.forEach(e => {
                var price="FREE"
                if(e.price!=0)price="BUY"

                list.unshift({
                    name: e.chapter_name+" "+price,
                    url: BASE_URL+e.series.series_slug+"/"+e.chapter_slug,
                    host: BASE_URL
                });
            });
            return Response.success(list);
        
    }
    return null;
}